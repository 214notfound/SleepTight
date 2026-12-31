const marks={
phoneWall:'M8 2h8q3 0 3 3v14q0 3-3 3H8q-3 0-3-3V5q0-3 3-3ZM5 15l5-5 3 3 2-2 4 4M14.5 6a1 1 0 1 0 0 2 1 1 0 1 0 0-2M10 19h4',
moon:'M20.5 14.5A9 9 0 1 1 10 3.2a7.6 7.6 0 0 0 10.5 11.3ZM17 2v6M14 5h6',
leaf:'M4 20Q7 13 16 9M6 17C0 5 16 7 20 3Q22 22 6 17Z',
sprout:'M12 21V12Q2 12 3 5Q12 5 12 12Q12 3 21 3Q21 11 12 12M6 21h12',
sun:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
auto:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 3v18M15 6v12m3-10v8',
tune:'M3 7h5m5 0h8M3 17h9m5 0h4M13 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0M17 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0',
clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2',
star:'M11 3Q11 12 2 13Q11 14 11 22Q12 14 20 13Q12 12 11 3ZM19 2v6M16 5h6',
right:'M9 6l6 6-6 6',arrow:'M3 12h17m-6-6 6 6-6 6',back:'M20 12H4m6-6-6 6 6 6',plus:'M5 12h14M12 5v14',
pen:'M4 16 17 3l4 4L8 20l-5 1ZM14 6l4 4',
mic:'M9 6a3 3 0 1 1 6 0v6a3 3 0 1 1-6 0ZM5 11a7 7 0 0 0 14 0M12 18v4M9 22h6',
check:'M4 13l5 5L20 6',close:'M5 5l14 14M5 19 19 5',
note:'M6 3h12q2 0 2 2v10l-6 6H6q-2 0-2-2V5q0-2 2-2ZM14 21v-6h6M8 8h8M8 12h4',
heart:'M12 21C6 16 2 13 2 8a5 5 0 0 1 10 0 5 5 0 0 1 10 0q0 5-10 13Z',
play:'M4 5v14l9-7ZM14 5l8 7-8 7'
};
function glyph(k){return '<svg class="mark" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" fill="none" stroke-width="1.65"><path d="'+marks[k]+'"/></svg>'}
