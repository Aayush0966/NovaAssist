const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Lets require('../assets/nlu/model.tflite') bundle the model for react-native-fast-tflite.
config.resolver.assetExts.push('tflite');

module.exports = config;
