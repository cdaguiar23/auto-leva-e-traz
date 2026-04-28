# Leva & Traz Auto (React Native / Expo SDK 54)

App em React Native baseado nas telas encontradas em `stitch_auto_leva_e_traz/stitch_auto_leva_e_traz/*`.

Este projeto está configurado para rodar no **Expo Go v54** (ou seja, **Expo SDK 54**).

## Telas implementadas

- `Auth`: Login e Cadastro (mock)
- `Explore`: Início (Mapa)
- `Services`: Oficinas credenciadas → Configurar serviço → Pagamento → Recibo
- `Tracking`: Acompanhamento em tempo real
- `Profile`: Perfil e veículos

## Requisitos

- Node.js **20.19+** (requisito mínimo do Expo SDK 54)
- Celular com **Expo Go v54**

## Rodando

1. Instale as dependências:
   - `npm.cmd install`
2. Garanta as versões compatíveis com o Expo SDK 54 (recomendado):
   - `npx.cmd expo install --check`
   - `npx.cmd expo install --fix`
3. Inicie o projeto:
   - `npm.cmd run start`
4. No celular, abra o **Expo Go v54** e escaneie o QR Code.

> Dica: PC e celular precisam estar na mesma rede (LAN). Se necessário, use a opção Tunnel no Expo CLI.

> Observação: como as telas vieram de um export HTML + PNG (Stitch), este app reimplementa os layouts em componentes React Native e usa dados mock.

## Problemas comuns

- Erro `Cannot find module 'babel-preset-expo'`: rode `npm.cmd install` novamente (o projeto já declara `babel-preset-expo` no `package.json`).
- Mapa não abre: confirme que instalou as deps do Expo SDK 54 com `npx.cmd expo install --fix` (inclui `react-native-maps`).

## Navegação

A navegação foi migrada para `react-navigation`:

- Abas: `Explore / Services / Tracking / Profile`
- Stack em `Services`: `Workshops → ConfigureService → Payment → Receipt`
- Stack de autenticação: `Login → Register` (antes das abas)

Se o Expo apontar algum pacote “invalid” ou incompatível, rode:

- `npx.cmd expo install --fix`

## Login (mock)

O app inicia em `Login`. Você pode usar qualquer e-mail válido e senha (mínimo 6 caracteres).

O login já vem preenchido com:

- E-mail: `ricardo@logistics.pro`
- Senha: `123456`

## Referência de design (export original)

Os arquivos originais (HTML + PNG) usados como base continuam em:

- `..\stitch_auto_leva_e_traz\stitch_auto_leva_e_traz\`
