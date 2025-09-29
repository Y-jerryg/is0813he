/**
 * This script compresses the project directory into a zip file, excluding the following:
 *  `*.zip` files at the root level directory
 *  `dist` directory
 *  `node_modules` directory
 *   directories and files that start with a dot (except`.vscode`, `.env`)
 *
 * To create a zip file, run the following command:
 * `node compressToZipFile.js`
 */
import JSZip from 'jszip';
import fsPromise from 'fs/promises';
import fs from 'fs';

// directory name
import path from 'path';
// __filenameと__dirname を 求める．
import { fileURLToPath } from 'url';
// import.meta.urlに実行中のファイルのURL(fileスキーム)が保持されている．
const __filename = fileURLToPath(import.meta.url);
// workspace directory
const __dirname = path.dirname(__filename);

// exclude the following files and directories
const exclude = [
  // exclude zip files at the root level directory
  /^\/[^\/]*\.zip$/,
  //  /^\/package-lock.json/,
  /^\/dist/,
  /^\/node_modules/,
  /^\/\./,
];

// include the following files and directories even though they start with '.'
const include = [
  /^\/\.vscode/,
  /^\/\.env$/,
]

const excludeFilter = (path) => exclude.some((pattern) => pattern.test(path) === true);
const includeFilter = (path) => include.some((pattern) => pattern.test(path) === true);

// check if the file or directory should be excluded
const addFileToZip = async (zip, relpath, currentPath) => {
  const stats = await fsPromise.stat(currentPath);
  const buffer = await fsPromise.readFile(currentPath);
  const zippath = relpath[0] === '/' ? relpath.substring(1) : relpath;
  zip.file(zippath, buffer, { binary: false, date: stats.mtime });
};

// add the file or directory to the zip file
const addToZip = async (zip, relpath, currentPath) => {
  if (excludeFilter(relpath) && !includeFilter(relpath)) {
    console.log(`[compressToZipFile] excluded: ${relpath}`);
    return;
  }
  const stats = await fsPromise.stat(currentPath);
  if (stats.isFile()) {
    await addFileToZip(zip, relpath, currentPath);
    console.log(`[compressToZipFile] file added: ${relpath}`);
  } else if (stats.isDirectory()) {
    const files = await fsPromise.readdir(currentPath);
    await Promise.all(files.map((file) => addToZip(zip, relpath + '/' + file, currentPath + path.sep + file)));
  }
};

// get current date and time as a string in the format of YYMMDDhhmmss
const getCurrentDateTimeString = () => {
  const now = new Date();
  const padZero = (number) => number.toString().padStart(2, '0');
  const year = now.getFullYear().toString().slice(-2);
  const month = padZero(now.getMonth() + 1); // Months are zero-based
  const day = padZero(now.getDate());
  const hours = padZero(now.getHours());
  const minutes = padZero(now.getMinutes());
  const seconds = padZero(now.getSeconds());
  return `${year}${month}${day}${hours}${minutes}${seconds}`;
}

// output ZIP file name
const outfile = `${__dirname.split(path.sep).pop()}_${getCurrentDateTimeString()}.zip`;

// compress the project directory into a ZIP file
export const compressToZipFile = async () => {
  const zip = new JSZip();
  console.log(`[compressToZipFile] compressing ${__dirname}`);
  await addToZip(zip, '', __dirname);
  await new Promise((resolve, reject) => {
    zip.generateNodeStream({ type: 'nodebuffer', streamFiles: true, compression: 'DEFLATE' })
      .pipe(fs.createWriteStream(outfile))
      .on('finish', () => {
        // JSZip generates a readable stream with a "end" event,
        // but is piped here in a writable stream which emits a "finish" event.
        console.log(`[compressToZipFile] ${outfile}  written.`);
        resolve();
      })
      .on('error', (err) => {
        console.log('error ' + err);
        reject(err);
      });
  })
};

compressToZipFile();
