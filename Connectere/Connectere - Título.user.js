// ==UserScript==
// @name         Título no Connectere
// @namespace    connectere
// @version      1.2.1
// @description  Coloca título nas páginas do Connectere
// @author       You
// @match        *://*.connectere.agr.br/*
// @icon         https://maisgestao.connectere.agr.br/icon.png
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    function atualizarTitulo() {
        const url = new URL(window.location.href);
        const segmentos = url.pathname.split('/').filter(Boolean);

        // Verifica se existe algum segmento no caminho
        if (segmentos.length === 0) return;

        // Remove caracteres não alfabéticos do primeiro segmento, preservando acentuação e cedilha
        segmentos[0] = segmentos[0].replace(/[^\p{L}]/gu, ' ');

        let titulo = '';
        // Título definido pela página
        // Páginas comuns recebem título especificado
        switch (segmentos[0]){

            case 'comercial':
                titulo = 'NFEs';
                switch (segmentos[1]){
                    case 'nfe_pendentes':
                        titulo += ' 1 - Manifestação';
                        break;
                    case 'nfes':
                        if (url.searchParams.has('tab')){
                            // página de nfses e ctes
                            if(url.searchParams.get('tab') !== 'empresa'){
                                // página 2 de nfes principais tem tab=empresa e deve ser ignorada
                                titulo = url.searchParams.get('tab');
                                break;
                            }
                        }
                        titulo += ' 2 - Confirmação';
                        break;
                    default:
                        titulo += segmentos.join(' - ');
                        break;
                }; // fim do switch de comercial/'segmentos[1]'
                break;

            case 'notas fiscais':
                titulo = 'NFEs 3 - Lançadas';
                if (segmentos.length > 1){
                    titulo = segmentos.join(' - ');
                }
                break;

            default: // Se não for uma página comumente utilizada, utiliza o caminho
                titulo = segmentos.join(' - ');
                break;
        };

        // Se estiver pesquisando
        if (url.searchParams.has('utf8')) {
            titulo += ' - pesquisa';
        }


        // Se estiver paginando, acrescenta o número da página
        if (url.searchParams.has('page')) {
            titulo += ' - pg ' + url.searchParams.get('page');
        }

        // Capitaliza a primeira letra
        titulo = titulo.charAt(0).toUpperCase() + titulo.slice(1);

        document.title = titulo;
    }

    // Primeira execução
    atualizarTitulo();

    // Navegação pelo Turbo
    document.addEventListener('turbo:load', atualizarTitulo);

    // Navegação pelo histórico do navegador
    window.addEventListener('popstate', atualizarTitulo);

})();