import test from 'node:test';
import assert from 'node:assert/strict';
import {
  extractGroundingSources,
  normalizeChatTurns,
} from './assistantHelpers';

test('extractGroundingSources extracts deduplicated web and maps sources with review snippets', () => {
  const rawChunks = [
    { web: { uri: 'https://example.com/game', title: 'Vancouver Sports Recap' } },
    { web: { uri: 'https://example.com/game', title: 'Duplicate URL' } },
    {
      maps: {
        uri: 'https://maps.google.com/?cid=12345',
        title: 'Stanley Park Seawall',
        placeAnswerSources: {
          reviewSnippets: [{ content: 'Crisp skyline reflections after rainfall.' }],
        },
      },
    },
  ];

  const sources = extractGroundingSources(rawChunks);
  assert.equal(sources.length, 2);
  assert.deepEqual(sources[0], {
    kind: 'web',
    title: 'Vancouver Sports Recap',
    uri: 'https://example.com/game',
  });
  assert.deepEqual(sources[1], {
    kind: 'maps',
    title: 'Stanley Park Seawall',
    uri: 'https://maps.google.com/?cid=12345',
    reviewSnippets: ['Crisp skyline reflections after rainfall.'],
  });
});

test('normalizeChatTurns filters invalid turns and caps conversation history', () => {
  const turns = normalizeChatTurns(
    [
      { role: 'user', text: '  Hello desk  ' },
      { role: 'model', text: '' },
      { role: 'system', text: 'ignored' },
      { role: 'model', text: 'Welcome to PG Visual Newsroom.' },
    ],
    2,
  );
  assert.deepEqual(turns, [
    { role: 'user', text: 'Hello desk' },
    { role: 'model', text: 'Welcome to PG Visual Newsroom.' },
  ]);
});
