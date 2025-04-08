import { chalkPromise } from "../lib/chalk";
import { scanAppComponents } from "../lib/pre-vue";
import { workerBuilder } from "./worker-builder";
const fs = require("node:fs");
const { resolve } = require("node:path");
import { md5 } from "md5js";

export async function jawdatPlugin({
  rootPath,
  tiers,
  tier,
  mode,
  isProd,
  env = {},
  extraInputs = {},
}) {
  const ids = [];
  const workersFiles = {};
  const workersFilesNames = {};

  const chalk = await chalkPromise;

  const tsConfig = JSON.parse(
    fs.readFileSync(resolve(rootPath, "./tsconfig.json"), {
      encoding: "utf8",
      flag: "r",
    })
  );

  return {
    name: "jawdatPlugin",
    config: async (config, { command }) => {
      const entries = {
        ...(await scanAppComponents(rootPath, [tier], env)),
        ...extraInputs,
      };

      console.log("\n", chalk.greenBright.bold("Entries Files"), " : \n");
      const keys = Object.keys(entries);
      let max = 0;
      keys.forEach((key) => {
        const length = key.length;
        if (length > max) {
          max = length;
        }
      });
      keys.forEach((key, i) => {
        console.log(
          chalk.blue(i + 1),
          " - ",
          chalk.yellow.bold(key.padEnd(max, " ")),
          " : ",
          chalk.gray.italic(entries[key])
        );
      });
      console.log("\n\n");

      config.build = config.build || {};
      config.build.rollupOptions = config.build.rollupOptions || {};
      config.build.rollupOptions.output =
        config.build.rollupOptions.output || {};

      config.build.rollupOptions.input = entries;

      config.build.assetsInlineLimit = (filePath, content) => {
        if (filePath.includes(".worker.ts")) {
          const filePathIn = filePath.replace(
            `${rootPath}/`.replaceAll("\\", "/"),
            ""
          );
          const baseName = filePathIn
            .split("/")
            .at(-1)
            .replace(".worker.ts", "");
          const filename = `${baseName}-worker-${md5(filePathIn)}`;
          workersFilesNames[filePathIn] = filename;

          const name = new URL(filePath).pathname
            .split("/")
            .at(-1)
            .replace(".worker.ts", "");
          workersFiles[name] = filePathIn;
        }
        return false;
      };

      config.build.rollupOptions.output.assetFileNames = (assetInfo) => {
        if (assetInfo.name.includes(".worker.ts")) {
          const filePathIn = assetInfo.originalFileNames.at(0);
          return `workers/${workersFilesNames[filePathIn]}.js`;
        }
        if (assetInfo.name === "style.css") {
          return "main.css";
        }
        return assetInfo.name.replace(regex, (phrase, tier, fileName, ext) => {
          if (assetInfo.name.includes(`/${env.DEFAULT_TIER}/`)) {
            return `[ext]/${fileName.toLowerCase()}.${ext}`;
          }
          return `[ext]/${tier}/${fileName.toLowerCase()}.${ext}`;
        });
      };

      config.build.rollupOptions.output.entryFileNames = (chunkInfo) => {
        const names = chunkInfo.name.split("_");
        if (names.length > 1) {
          const tierName = names[0];
          if (tiers.includes(tierName)) {
            names.splice(0, 1);
            const name = names.join("_");
            return `apps/${name}.[hash].js`;
          }
        }
        return "[name].[hash].js";
      };

      config.build.rollupOptions.output.chunkFileNames = (dataInfo) => {
        return `chunk/${dataInfo.name}.[hash].js`;
      };

      config.build.rollupOptions.output.manualChunks = (id) => {
        if (id.includes("node_modules")) {
          const name = id.split("/node_modules/.pnpm/")[1].split("/")[0];
          return `m${md5(name)}`;
        }
      };
    },
    configResolved(resolvedConfig) {},
    options(options) {},
    buildStart(options) {},
    load(id) {
      ids.push(id);
    },
    transform(code, id) {
      if (id.includes("?vue&type=style")) {
        return {
          code: `@layer components { ${code} }`,
          map: null,
        };
      }
      if (id.includes("node_modules") && id.includes(".css")) {
        return {
          code: `@layer components { ${code} }`,
          map: null,
        };
      }
      return {
        code,
        map: null,
      };
    },
    buildEnd(error) {},
    async closeBundle() {
      // complete css file
      const filename = `${rootPath}/public/${mode}/${tier}/main.css`;
      if (fs.existsSync(filename)) {
        let css = fs.readFileSync(filename, { encoding: "utf8", flag: "r" });
        css = css.replace(
          '@charset "UTF-8";',
          '@charset "UTF-8";@layer bootstrap, preLayout, layout, components, end;'
        );
        css = css.replaceAll(env.APP_URL, "../..");
        fs.writeFileSync(filename, css);
        if (!fs.existsSync(`${rootPath}/runtime/vite`)) {
          fs.mkdirSync(`${rootPath}/runtime/vite`);
        }
        fs.writeFileSync(
          `${rootPath}/runtime/vite/${mode}-${tier}-files.txt`,
          ids.join("\n")
        );
      }

      // build workers files
      if (Object.keys(workersFiles).length > 0) {
        await workerBuilder(
          rootPath,
          mode,
          tier,
          isProd,
          workersFiles,
          workersFilesNames
        )
      }
    },
  };
}
