import commonjs from "@rollup/plugin-commonjs";
import json from "@rollup/plugin-json";
import { nodeResolve } from "@rollup/plugin-node-resolve";

const config = {
    input: "main.js",
    output: {
        esModule: true,
        file: "dist/main.js",
        format: "es",
        sourcemap: false,
    },
    plugins: [
        commonjs(),
        json(),
        nodeResolve({ preferBuiltins: true })
    ],
};

export default config;
