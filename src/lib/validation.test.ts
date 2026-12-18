import { describe, expect, it } from "vitest";
import { validateExcuse } from "./validation";

describe("validateExcuse", () => {
it("accepte une excuse valide", () => {
const result = validateExcuse({
texte: "Ça marchait sur ma machine",
categorie: "PROD",
auteur: "Pierre",
});
expect(result.ok).toBe(true);
});

it("refuse un texte trop court", () => {
const result = validateExcuse({ texte: "court", categorie: "PROD" });
expect(result).toMatchObject({ ok: false });
});

it("refuse un texte trop long", () => {
const result = validateExcuse({ texte: "a".repeat(201), categorie: "PROD" });
expect(result).toMatchObject({ ok: false });
});

it("compte les caractères sans les espaces de début et de fin", () => {
// 9 caractères utiles, 13 avec les espaces
const result = validateExcuse({ texte: " 123456789 ", categorie: "PROD" });
expect(result).toMatchObject({ ok: false });
});

it("refuse une catégorie inconnue", () => {
const result = validateExcuse({ texte: "Ça marchait sur ma machine", categorie: "INCONNUE" });
expect(result).toMatchObject({ ok: false });
});

it("refuse un pseudo trop long", () => {
const result = validateExcuse({
texte: "Ça marchait sur ma machine",
categorie: "PROD",
auteur: "a".repeat(31),
});
expect(result).toMatchObject({ ok: false });
});

it("transforme un pseudo vide en null", () => {
const result = validateExcuse({
texte: "Ça marchait sur ma machine",
categorie: "PROD",
auteur: "",
});
expect(result).toMatchObject({ ok: true, value: { auteur: null } });
});

it("transforme un pseudo fait uniquement d'espaces en null", () => {
const result = validateExcuse({
texte: "Ça marchait sur ma machine",
categorie: "PROD",
auteur: " ",
});
expect(result).toMatchObject({ ok: true, value: { auteur: null } });
});
});
