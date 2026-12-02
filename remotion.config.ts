import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("jpeg");
// WebGL (Three.js) needs a GPU-capable renderer in headless Chrome.
Config.setChromiumOpenGlRenderer("angle");
Config.setConcurrency(1);
