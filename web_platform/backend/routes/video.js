'use strict';
const express = require('express');

function videoRoutes(controller) {
  const router = express.Router();
  router.post('/upload', controller.uploadVideo);
  router.post('/scan', controller.scanVideos);
  router.post('/make_query', controller.makeQuery);
  router.get('/results/:videoName', controller.getScanResults);
  router.get('/videos', controller.getVideosList);
  return router;
}

module.exports = videoRoutes;
