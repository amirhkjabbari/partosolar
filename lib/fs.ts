import * as nodeFs from 'fs';

export const preload = () => {
  void nodeFs;
};

export const flush = async () => {};

export const existsSync = nodeFs.existsSync;
export const readdirSync = nodeFs.readdirSync;
export const readFileSync = nodeFs.readFileSync;
export const statSync = nodeFs.statSync;
export const mkdirSync = nodeFs.mkdirSync;
export const writeFileSync = nodeFs.writeFileSync;
export const unlinkSync = nodeFs.unlinkSync;

export default {
  existsSync,
  readdirSync,
  readFileSync,
  statSync,
  mkdirSync,
  writeFileSync,
  unlinkSync,
  flush,
  preload,
};
