const { getDefaultConfig } = require('metro-config');

module.exports = {
  getTransformModulePath() {
    return require.resolve('react-native-typescript-transformer');
  },
  getSourceExts() {
    return ['ts', 'tsx', 'obj'];
  },
  async getAssetExts() {
    const {
      resolver: { assetExts },
    } = await getDefaultConfig();
    return [...assetExts, 'obj', 'mtl', 'JPG', 'vrx', 'fbx', 'hdr'];
  },
};
