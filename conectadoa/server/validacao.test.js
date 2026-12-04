import assert from "node:assert/strict";
import test from "node:test";
import { validarDoacao, validarDoador } from "./validacao.js";

void test("validarDoador aceita os campos válidos e opcionais", () => {
  assert.equal(
    validarDoador({
      nome: "Ana Souza",
      email: "ana@example.com",
      telefone: "(11) 99999-1234",
    }),
    null,
  );
  assert.equal(validarDoador({ nome: "Ana Souza" }), null);
});

void test("validarDoador rejeita payload inválido, nome vazio ou longo demais", () => {
  assert.equal(validarDoador(null), "Dados do doador inválidos");
  assert.equal(validarDoador({ nome: "   " }), "Nome é obrigatório");
  assert.equal(validarDoador({ nome: "a".repeat(151) }), "Nome deve ter no máximo 150 caracteres");
});

void test("validarDoador rejeita e-mail e telefone inválidos", () => {
  assert.equal(validarDoador({ nome: "Ana Souza", email: "email-invalido" }), "E-mail inválido");
  assert.equal(
    validarDoador({ nome: "Ana Souza", telefone: "1".repeat(21) }),
    "Telefone deve ter no máximo 20 caracteres",
  );
});

void test("validarDoacao aceita uma doação com itens válidos", () => {
  assert.equal(
    validarDoacao({
      id_doador: 1,
      data_doacao: "2026-10-22",
      itens: [
        { id_item: 1, quantidade: 4 },
        { id_item: 2, quantidade: 6 },
      ],
    }),
    null,
  );
});

void test("validarDoacao rejeita payload, doador, data e lista de itens inválidos", () => {
  assert.equal(validarDoacao(null), "Dados da doação inválidos");
  assert.equal(
    validarDoacao({ data_doacao: "2026-10-22", itens: [{ id_item: 1, quantidade: 1 }] }),
    "id_doador é obrigatório e deve ser um número inteiro",
  );
  assert.equal(
    validarDoacao({
      id_doador: 1,
      data_doacao: "22/10/2026",
      itens: [{ id_item: 1, quantidade: 1 }],
    }),
    "data_doacao deve estar no formato AAAA-MM-DD",
  );
  assert.equal(
    validarDoacao({ id_doador: 1, data_doacao: "2026-10-22", itens: [] }),
    "Informe pelo menos um item",
  );
});

void test("validarDoacao rejeita item nulo, quantidade inválida e IDs duplicados", () => {
  assert.equal(
    validarDoacao({ id_doador: 1, data_doacao: "2026-10-22", itens: [null] }),
    "Cada item precisa de um id_item inteiro",
  );
  assert.equal(
    validarDoacao({
      id_doador: 1,
      data_doacao: "2026-10-22",
      itens: [{ id_item: 1, quantidade: 0 }],
    }),
    "A quantidade de cada item deve ser um inteiro maior que zero",
  );
  assert.equal(
    validarDoacao({
      id_doador: 1,
      data_doacao: "2026-10-22",
      itens: [
        { id_item: 1, quantidade: 1 },
        { id_item: 1, quantidade: 2 },
      ],
    }),
    "O mesmo item aparece mais de uma vez",
  );
});
