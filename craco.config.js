const { ModuleFederationPlugin } = require("webpack").container;
const deps = require("./package.json").dependencies;

module.exports = {
  webpack: {
    plugins: {
      add: [
        new ModuleFederationPlugin({
          name: "containerApp",
          remotes: {
            headerApp:
              "headerApp@https://mfe-header-ten.vercel.app/remoteEntry.js",
            footerApp:
              "footerApp@https://mfe-footer-alpha.vercel.app/remoteEntry.js",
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
