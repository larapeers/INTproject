const tracks = [
  ["A World Of Madness, junglized","001 - A World Of Madness, junglized [Tov6BFlkegw].mp3"],
  ["Floex · Clockwise Operetta","002 - Machinarium Soundtrack 03 - Clockwise Operetta (Tomas Dvorak) [jryus3IfS6Y].mp3"],
  ["Floex · The Bottom","003 - Machinarium Soundtrack 01 - The Bottom (Tomas Dvorak) [XHPjpflNssY].mp3"],
  ["Floex · The Sea","004 - Machinarium Soundtrack 02 - The Sea (Tomas Dvorak) [PmzKsWSkROQ].mp3"],
  ["Floex · Nanorobot Tune","005 - Machinarium Soundtrack 04 - Nanorobot Tune (Tomas Dvorak) [hswaCxxYpvE].mp3"],
  ["Floex · The Mezzanine","006 - Machinarium Soundtrack 05 - The Mezzanine (Tomas Dvorak) [HCjS3kpLCSw].mp3"],
  ["Floex · Mr. Handagote","007 - Machinarium Soundtrack 06 - Mr. Handagote (Tomas Dvorak) [UvDvawzJ3s8].mp3"],
  ["Floex · Gameboy Tune","008 - Machinarium Soundtrack 07 - Gameboy Tune (Tomas Dvorak) [fpPnJyfEwkA].mp3"],
  ["Floex · The Furnace","009 - Machinarium Soundtrack 08 - The Furnace (Tomas Dvorak) [mGtZ3pp81fM].mp3"],
  ["Floex · The Prison","010 - Machinarium Soundtrack 10 - The Prison (Tomas Dvorak) [eX3A76eddUU].mp3"],
  ["Floex · The Black Cap Brotherhood","011 - Machinarium Soundtrack 09 - The Black Cap Brotherhood (Tomas Dvorak) [ZQWIZNkJSBk].mp3"],
  ["Floex · The Glasshouse With Butterfly","012 - Machinarium Soundtrack 11 - The Glasshouse With Butterfly (Tomas Dvorak) [dy8HXFrqpCI].mp3"],
  ["Floex · The Castle","013 - Machinarium Soundtrack 12 - The Castle (Tomas Dvorak) [Ar1iQGAyWNM].mp3"],
  ["Floex · The Elevator","014 - Machinarium Soundtrack 13 - The Elevator (Tomas Dvorak) [5AyvjrRS2ys].mp3"],
  ["Floex · The End (Prague Radio) (Vojtech Zelinsky)","015 - Machinarium Soundtrack 14 - The End (Prague Radio) (Vojtech Zelinsky) [ZRtCOJ6yrXw].mp3"],
  ["Floex · The Robot Band Tune","016 - Machinarium Bonus EP 01 - The Robot Band Tune  (Tomas Dvorak) [eCGlt-a4xiM].mp3"],
  ["Floex · Pipe Wrench Dubstep","017 - Machinarium Bonus EP 02 - Pipe Wrench Dubstep (Tomas Dvorak) [vwpml0LMQ9w].mp3"],
  ["Floex · Game In The Brain","018 - Machinarium Bonus EP 03 - Game In The Brain (Tomas Dvorak) [WDGPzAGqsNQ].mp3"],
  ["Floex · Defusing The Bomb","019 - Machinarium Bonus EP 04 - Defusing The Bomb (Tomas Dvorak) [BTa2ZPlhApc].mp3"]
];

for (const audio of document.querySelectorAll('audio')) {
  const current = decodeURIComponent(new URL(audio.src).pathname.split('/').pop());
  const title = audio.previousElementSibling;
  const select = document.createElement('select');
  select.className = 'track-select';
  select.setAttribute('aria-label', 'Choose a song');

  for (const [label, file] of tracks) {
    const option = new Option(label, file);
    select.add(option);
  }

  select.value = current;
  audio.after(select);
  select.addEventListener('change', () => {
    const playing = !audio.paused;
    const label = select.selectedOptions[0].textContent;
    audio.src = 'Music/' + encodeURIComponent(select.value);
    title.textContent = label;
    audio.setAttribute('aria-label', label);

    if (playing) {
      audio.play().catch(() => {
        // The native play control remains available if playback is interrupted.
      });
    }
  });
}
