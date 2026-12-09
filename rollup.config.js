import resolve from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import typescript from '@rollup/plugin-typescript';
import terser from '@rollup/plugin-terser';
import external from 'rollup-plugin-peer-deps-external';
import postcss from 'rollup-plugin-postcss';
import dts from 'rollup-plugin-dts';

const packageJson = require('./package.json');

// @rollup/plugin-typescript requires declarations to be written inside the
// output's own directory, so each output format gets its own build.
const buildPlugins = (outDir) => [
  external(),
  resolve(),
  commonjs(),
  typescript({
    tsconfig: './tsconfig.json',
    outDir,
    declarationDir: `${outDir}/types`,
    outputToFilesystem: true,
  }),
  postcss(),
  terser()
];

export default [{
  input: 'src/index.ts',
  output: {
    file: packageJson.main,
    format: 'cjs',
    sourcemap: true,
    name: 'react-lib'
  },
  plugins: buildPlugins('dist/cjs'),
},
{
  input: 'src/index.ts',
  output: {
    file: packageJson.module,
    format: 'esm',
    sourcemap: true
  },
  plugins: buildPlugins('dist/esm'),
},
{
  input: 'dist/esm/types/index.d.ts',
  output: [{ file: 'dist/index.d.ts', format: "esm" }],
  external: [/\.css$/],
  plugins: [dts()],
},
]
