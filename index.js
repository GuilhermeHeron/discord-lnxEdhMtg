const Discord = require('discord.js');
const client = new Discord.Client();
const linkEspecifico = 'https://spelltable.wizards.com/game/';
const parteAdicional = '?spectate=true';

client.once('ready', () => {
    console.log(`Bot conectado como ${client.user.tag}`);
});

client.on('message', message => {
    if (message.author.bot) return;

    if (message.content.includes(linkEspecifico)) {
        const parteLink = message.content.split(linkEspecifico)[1];

        const novoLink = linkEspecifico + parteLink + parteAdicional;

        message.channel.send(`Assista a partida por esse link:\r ${novoLink}`);
    }
});

client.login('seu token');