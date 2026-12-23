export default {
  mode: "development",
  entry: "./src/index.html",
  devtool: "eval-source-map",
  output: {
    clean: true,
  },
  module: {
    rules: [
      {
        test: /\.(png|svg|jpg"jpeg|gif)$/i,
        type: "asset/resource",
      },
    ],
  },
};
