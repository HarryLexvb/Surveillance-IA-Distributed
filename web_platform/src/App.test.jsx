import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import axios from 'axios';
import App from './App';

vi.mock('axios', () => ({ default: { get: vi.fn(), post: vi.fn() } }));

beforeEach(() => {
  vi.resetAllMocks();
  URL.createObjectURL = vi.fn(() => 'blob:local-preview');
  URL.revokeObjectURL = vi.fn();
  window.alert = vi.fn();
});
afterEach(cleanup);

test('muestra la aplicacion y consulta solo el backend local', async () => {
  axios.get.mockResolvedValue({ data: { videos: [] } });
  render(<App />);
  expect(screen.getByText('Surveillance AI Distributed App')).toBeTruthy();
  expect(await screen.findByText('No results found')).toBeTruthy();
  expect(axios.get).toHaveBeenCalledWith('http://127.0.0.1:5000/api/videos/videos');
});

test('no repite la consulta de la lista en cada render', async () => {
  axios.get.mockImplementation((url) =>
    Promise.resolve({ data: url.endsWith('/videos/videos') ? { videos: ['synthetic_demo_1'] } : { results: [] } })
  );
  render(<App />);
  expect(await screen.findByText('Results for synthetic_demo_1')).toBeTruthy();
  await new Promise((resolve) => setTimeout(resolve, 200));
  const listCalls = axios.get.mock.calls.filter(([url]) => url.endsWith('/videos/videos'));
  expect(listCalls).toHaveLength(1);
});

test('el video subido se reproduce desde el archivo local y el aviso lleva su nombre', async () => {
  axios.get.mockResolvedValue({ data: { videos: [] } });
  axios.post.mockResolvedValue({ data: { message: 'Video uploaded successfully' } });
  const { container } = render(<App />);
  const file = new File(['synthetic'], 'demo.mp4', { type: 'video/mp4' });
  fireEvent.change(container.querySelector('#upload-input'), { target: { files: [file] } });

  await waitFor(() => expect(container.querySelector('video')).toBeTruthy());
  expect(container.querySelector('video').getAttribute('src')).toBe('blob:local-preview');
  expect(URL.createObjectURL).toHaveBeenCalledWith(file);
  expect(window.alert).toHaveBeenCalledWith('Video uploaded: demo.mp4 as Video 1');
  expect(window.alert.mock.calls.flat().join(' ')).not.toContain('undefined');

  fireEvent.contextMenu(screen.getByText('Video 1'));
  fireEvent.click(screen.getByText('Delete'));
  expect(container.querySelector('video')).toBeNull();
  expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:local-preview');
});
