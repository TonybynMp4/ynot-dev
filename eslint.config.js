import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import tsPlugin from "@typescript-eslint/eslint-plugin";
import drizzle from "eslint-plugin-drizzle";

const drizzleObjectName = ["db", "ctx.db"];

/** @param {string} name */
const tsConfig = (name) =>
	/** @type {import("eslint").Linter.Config[]} */ (tsPlugin.configs[name]);

/** @type {import("eslint").Linter.Config[]} */
const config = [
	{ ignores: [".next/**", "node_modules/**", "next-env.d.ts", "JSONLocales/**"] },
	...nextCoreWebVitals,
	...tsConfig("flat/recommended-type-checked"),
	...tsConfig("flat/stylistic-type-checked"),
	{
		files: ["**/*.{ts,tsx}"],
		languageOptions: {
			parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname },
		},
		plugins: { drizzle },
		rules: {
			"@typescript-eslint/array-type": "off",
			"@typescript-eslint/consistent-type-definitions": "off",
			"@typescript-eslint/consistent-type-imports": [
				"warn",
				{ prefer: "type-imports", fixStyle: "inline-type-imports" },
			],
			"@typescript-eslint/no-unused-vars": ["warn", { argsIgnorePattern: "^_" }],
			"no-restricted-imports": [
				"error",
				{
					paths: [
						{
							name: "next/navigation",
							importNames: ["redirect", "usePathname", "useRouter", "getPathname"],
							message: "Please use the peer component from `@/i18n/navigation` instead.",
						},
						{
							name: "next/link",
							importNames: ["Link", "default"],
							message: "Please use the peer component from `@/i18n/navigation` instead.",
						},
					],
				},
			],
			"@typescript-eslint/require-await": "off",
			"@typescript-eslint/no-misused-promises": [
				"error",
				{ checksVoidReturn: { attributes: false } },
			],
			"drizzle/enforce-delete-with-where": ["error", { drizzleObjectName }],
			"drizzle/enforce-update-with-where": ["error", { drizzleObjectName }],
		},
	},
	{
		files: ["**/*.{js,cjs,mjs}"],
		.../** @type {import("eslint").Linter.Config} */ (tsPlugin.configs["flat/disable-type-checked"]),
	},
];

export default config;
