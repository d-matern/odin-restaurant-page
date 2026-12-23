export default {
  entry: {
    app: "./src/index.html",
  },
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
