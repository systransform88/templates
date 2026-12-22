import { bindings, defineConfig, exports, triggers } from "cf/config";

export default defineConfig({
	worker: {
		name: "diginance-asia",
		compatibilityDate: "2026-02-24",
		compatibilityFlags: ["nodejs_compat"],
		entrypoint: "./src/worker.ts",
		triggers: [
			triggers.scheduled({
				schedule: "* * * * *",
			}),
		],
		env: {
			DB: bindings.d1({
				name: "diginance-asia",
			}),
			MEDIA: bindings.r2({
				name: "diginance-asia-media",
			}),
			EMDASH_ROOMS: bindings.durableObject({
				worker: "diginance-asia",
				exportName: "EmDashRoom",
			}),
		},
		exports: {
			EmDashRoom: exports.durableObject({
				storage: "sqlite",
			}),
		},
	},
});
