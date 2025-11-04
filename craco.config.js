const { ModuleFederationPlugin } = require("webpack").container;
const deps = require("./package.json").dependencies;

module.exports = {
  webpack: {
    plugins: {
      add: [
        new ModuleFederationPlugin({
          name: "containerApp",
          remotes: {
            headerApp: "headerApp@http://localhost:3000/remoteEntry.js",
            footerApp: "footerApp@http://localhost:3001/remoteEntry.js",
          },
          shared: {
            ...deps,
            react: { singleton: true, requiredVersion: deps.react },
            "react-dom": {
              singleton: true,
              requiredVersion: deps["react-dom"],
            },
          },
        }),
      ],
    },
    configure: (webpackConfig) => {
      webpackConfig.output.publicPath = "auto";
      return webpackConfig;
    },
  },
};
