import * as mobilenet from "@tensorflow-models/mobilenet";
import "@tensorflow/tfjs";

let model = null;

export const loadModel = async () => {
  if (!model) {
    model = await mobilenet.load();
  }
  return model;
};

export const analyzeImage = async (imageElement) => {
  const model = await loadModel();
  const predictions = await model.classify(imageElement);

  return predictions; 
  // [{ className: "pizza", probability: 0.85 }, ...]
};