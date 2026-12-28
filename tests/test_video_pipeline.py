"""
Flujo de analisis con video sintetico, YOLO y OpenAI simulados y la red bloqueada.
Se omite si no estan instaladas las dependencias de analisis de video.
"""
import json
import os
import socket
import subprocess
import sys
import types
from pathlib import Path

import pytest

cv2 = pytest.importorskip("cv2")
np = pytest.importorskip("numpy")
torch = pytest.importorskip("torch")
pytest.importorskip("ultralytics")
pytest.importorskip("openai")

ROOT = Path(__file__).resolve().parents[1]


class FakeYolo:
    def __init__(self, name):
        pass

    def __call__(self, frame):
        mask = torch.zeros((1, 640, 640))
        mask[0, 200:400, 100:200] = 1
        box = types.SimpleNamespace(xyxy=torch.tensor([[100.0, 200.0, 200.0, 400.0]]), cls=torch.tensor(0))
        return [types.SimpleNamespace(boxes=[box], masks=types.SimpleNamespace(data=mask), names={0: "person"})]


def fake_completion(**request):
    prompt = request["messages"][0]["content"][0]["text"]
    if "scene" in prompt:
        body = {"scene": {"environment_type": "plaza", "description": "it's synthetic", "features": {}}}
    else:
        body = {"detections": [{"object_name": "person", "features": {}}]}
    message = types.SimpleNamespace(content=json.dumps(body))
    return types.SimpleNamespace(choices=[types.SimpleNamespace(message=message)])


def analyse(package_root, work, monkeypatch):
    def blocked(*args, **kwargs):
        raise RuntimeError("network blocked in tests")

    monkeypatch.setattr(socket.socket, "connect", blocked)
    monkeypatch.setenv("OPENAI_API_KEY", "test-placeholder")
    monkeypatch.setenv("YOLO_OFFLINE", "True")
    monkeypatch.setenv("YOLO_CONFIG_DIR", str(work / "yolo"))
    for name in [m for m in sys.modules if m == "src" or m.startswith("src.")]:
        monkeypatch.delitem(sys.modules, name)
    monkeypatch.syspath_prepend(str(package_root))
    from src import gpt_detector, video_processor, yolo_detection

    monkeypatch.setattr(yolo_detection, "YOLO", FakeYolo)
    monkeypatch.setattr(gpt_detector.client.chat.completions, "create", fake_completion)

    videos = work / "videos"
    videos.mkdir()
    writer = cv2.VideoWriter(str(videos / "synthetic_demo.mp4"), cv2.VideoWriter_fourcc(*"mp4v"), 10, (320, 240))
    for index in range(40):
        frame = np.full((240, 320, 3), 40, np.uint8)
        cv2.rectangle(frame, (index * 6, 60), (index * 6 + 60, 180), (200, 200, 200), -1)
        writer.write(frame)
    writer.release()

    video_processor.process_videos_in_folder(str(videos), str(work / "detections"))
    result = work / "detections" / "synthetic_demo"
    assert (result / "escenario_analysis.json").exists()
    return next(result.glob("detections_*.txt")).read_text().strip()


def test_web_backend_pipeline(tmp_path, monkeypatch):
    line = analyse(ROOT / "web_platform" / "backend" / "python", tmp_path, monkeypatch)
    assert line.startswith("person,") and line.split(",")[5].isalpha()


def test_cluster_pipeline_and_generators(tmp_path, monkeypatch):
    line = analyse(ROOT / "AI_cluster", tmp_path, monkeypatch)
    assert "np." not in line
    for script in ["escenario_cvs", "features_csv", "features_query", "generate_obj_txt",
                   "generate_scenario", "objects_csv"]:
        subprocess.run([sys.executable, "-B", str(ROOT / "AI_cluster" / f"{script}.py")], cwd=tmp_path,
                       check=True, capture_output=True, env={**os.environ, "PYTHONIOENCODING": "utf-8"})
    assert "person,synthetic_demo" in (tmp_path / "objects_data.csv").read_text(encoding="utf-8")
    assert "INSERT INTO objects" in (tmp_path / "insert_queries.txt").read_text()
    assert "it\\'s synthetic" in (tmp_path / "insert_scenarios_queries_combined.txt").read_text()
