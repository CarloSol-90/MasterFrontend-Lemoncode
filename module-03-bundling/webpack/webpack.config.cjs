const HtmlWebpackPlugin = require('html-webpack-plugin')
const { DefinePlugin } = require('webpack')
const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer')

module.exports = (env, { mode }) => ({
  mode,
  entry: './src/main.tsx',
  output: { clean: true },
  resolve: { extensions: ['.tsx', '.ts', '.js'] },
  module: {
    rules: [
      { test: /\.tsx?$/, exclude: /node_modules/, use: 'ts-loader' },
      { test: /\.scss$/, use: ['style-loader', 'css-loader', 'sass-loader'] },
      { test: /\.svg$/, type: 'asset/resource' },
    ],
  },
  plugins: [
    new HtmlWebpackPlugin({ template: './src/index.html' }),
    new DefinePlugin({
      APP_MESSAGE: JSON.stringify(
        mode === 'production' ? 'Webpack en producción' : 'Webpack en desarrollo',
      ),
    }),
    ...(env.analyze ? [new BundleAnalyzerPlugin({
      analyzerMode: 'static',
      openAnalyzer: false,
    })] : []),
  ],
})
