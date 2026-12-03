import React from "react";
// Importando as ferramentas da Testing bibrary
// reden -> desenha o componente em uma tela virtual na memoria
// fireEvent -> simula ações reais do usuario (como toques ou digitação)
// screen -> representa a tela virtual para buscarmos os elementos
import { render, fireEvent, screen } from "@testing-library/react-native";

import { Contador } from "../Contador";

// criuar um grupo para organizar os testes
// todos os testes que pertencem ao mesmo componente
describe("Componente Contador", () => {
  // it() -> define um caso de teste
  it("1. deve exibir o título personalizado enviado via props", async () => {
    // renderiza o componente na tela virtual
    await render(<Contador titulo="Pontuação do Jogo" />);

    // procura na tela virtual um elemento <Text> com esse texto exato
    expect(screen.getByText("Pontuação do Jogo")).toBeTruthy();
  });

  it("2. deve atualizar o valor corretamente após somar e subtrair em sequência", async () => {
    await render(<Contador />);

    // captura os elementos atravez do atributo 'testId'
    const botaoMais = screen.getByTestId("btn-incrementar");
    const botaoMenos = screen.getByTestId("btn-decrementar");
    const visor = screen.getByTestId("valor-contador");

    // simula 3 toque no botão +1 e 1 toque no botão -1 (1, 2, 3, 2)
    await fireEvent.press(botaoMais);
    await fireEvent.press(botaoMais);
    await fireEvent.press(botaoMais);
    await fireEvent.press(botaoMenos);

    // verifica se o conteudo exibido dentro do <Text testID="valor-contador">
    // é exatamente igual a 2
    expect(visor.props.children).toBe(2);
  });

  it("3. deve manter o valor em 0 se o usuário clicar em -1 logo ao abrir o app", async () => {
    await render(<Contador />);

    const botaoMenos = screen.getByTestId("btn-decrementar");
    const visor = screen.getByTestId("valor-contador");

    await fireEvent.press(botaoMenos);
    await fireEvent.press(botaoMenos);

    expect(visor.props.children).toBe(0);
  });
});
