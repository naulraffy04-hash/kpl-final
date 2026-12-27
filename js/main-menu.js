(function () {
  var room = document.getElementById("room");
  if (!room || typeof startGame !== "function") return;
  room.insertAdjacentHTML(
    "beforeend",
    '<div id="mainMenu"><div class="bgf" aria-hidden="true"><i class="bgi"></i><i class="bgd"></i></div><div class="stage"><section id="sMain"><img class="shot" alt="" src="images1/inline/98ed2943daf9.webp"><div class="mmD mmS" aria-hidden="true"><div class="ttl" style="left:853.60px;top:244.80px;width:700.00px;height:701.60px"><div class="w w1"><img alt="" draggable="false" src="images1/inline/416d03086fc6.webp"><div class="shine"><i></i></div></div><div class="w w2"><img alt="" draggable="false" src="images1/inline/07079c6e7f5f.webp"><div class="shine"><i></i></div></div><div class="w w3"><img alt="" draggable="false" src="images1/inline/3ecfded750c3.webp"><div class="shine"><i></i></div></div></div><img class="kt-card" data-n="3" alt="" draggable="false" style="left:1424.00px;top:49.60px;width:226.40px;height:244.00px" src="images1/inline/1582f5094f5e.webp"><img class="kt-card" data-n="2" alt="" draggable="false" style="left:1312.80px;top:6.40px;width:185.60px;height:229.60px" src="images1/inline/d274ee7aae91.webp"><img class="kt-card" data-n="1" alt="" draggable="false" style="left:1184.00px;top:9.60px;width:162.40px;height:215.20px" src="images1/inline/093b30e820f2.webp"><img class="kt-card" data-n="0" alt="" draggable="false" style="left:1040.00px;top:41.60px;width:220.00px;height:243.20px" src="images1/inline/d97103d93435.webp"><img class="kt-star" alt="" draggable="false" style="left:849.60px;top:123.20px;width:192.00px;height:183.20px" src="images1/inline/a9db6b58fd63.webp"><img class="kt-star s2" alt="" draggable="false" style="left:1374.40px;top:896.80px;width:192.00px;height:183.20px" src="images1/inline/d001881c58b9.webp"></div><h2 class="hd mm">Main Menu</h2><button class="hit" id="mmPlay" aria-label="Multiplayer" style="left:60px;top:393px;width:495px;height:204px;border-radius:50px">Multiplayer</button><button class="hit" id="mmHow" aria-label="How to play" style="left:60px;top:625px;width:495px;height:131px;border-radius:50px">How to play</button><button class="hit" id="mmQuit" aria-label="Quit" style="left:60px;top:784px;width:495px;height:131px;border-radius:50px">Quit</button></section><section id="sHost"><img class="shot" alt="" src="images1/inline/98ed2943daf9.webp"><h2 class="hd lb">Lobby</h2><h2 class="hd se">Select</h2><button class="hit" id="hc" aria-label="Create" style="left:60px;top:297px;width:495px;height:204px;border-radius:50px">Create</button><button class="hit" id="hj" aria-label="Join" style="left:60px;top:541px;width:495px;height:203px;border-radius:50px">Join</button><button class="hit" id="hb" aria-label="Back" style="left:60px;top:784px;width:495px;height:131px;border-radius:50px">Back</button><input class="nm" maxlength="12" aria-label="Your name" placeholder="Your Name"><button class="hit av" data-k="mint" aria-label="mint" style="left:1388px;top:403px;width:150px;height:150px;border-radius:50%"></button><button class="hit av" data-k="lime" aria-label="lime" style="left:1597px;top:403px;width:150px;height:150px;border-radius:50%"></button><button class="hit av" data-k="lilac" aria-label="lilac" style="left:1388px;top:612px;width:150px;height:150px;border-radius:50%"></button><button class="hit av" data-k="rose" aria-label="rose" style="left:1597px;top:606px;width:150px;height:150px;border-radius:50%"></button><button class="hit av" data-k="violet" aria-label="violet" style="left:1388px;top:821px;width:150px;height:150px;border-radius:50%"></button><button class="hit av" data-k="coral" aria-label="coral" style="left:1597px;top:811px;width:150px;height:150px;border-radius:50%"></button><div class="plist" id="hList"></div><div class="code">Room Code <span id="hCode"></span></div><button class="hit" id="hGo" aria-label="Start" style="left:1121px;top:874px;width:184px;height:71px;border-radius:36px">Start</button></section><section id="sJoin"><img class="shot" alt="" src="images1/inline/98ed2943daf9.webp"><h2 class="hd lb">Lobby</h2><h2 class="hd se">Select</h2><button class="hit" id="jc" aria-label="Create" style="left:60px;top:297px;width:495px;height:204px;border-radius:50px">Create</button><button class="hit" id="jj" aria-label="Join" style="left:60px;top:541px;width:495px;height:203px;border-radius:50px">Join</button><button class="hit" id="jb" aria-label="Back" style="left:60px;top:784px;width:495px;height:131px;border-radius:50px">Back</button><input class="nm" maxlength="12" aria-label="Your name" placeholder="Your Name"><button class="hit av" data-k="mint" aria-label="mint" style="left:1388px;top:403px;width:150px;height:150px;border-radius:50%"></button><button class="hit av" data-k="lime" aria-label="lime" style="left:1597px;top:403px;width:150px;height:150px;border-radius:50%"></button><button class="hit av" data-k="lilac" aria-label="lilac" style="left:1388px;top:612px;width:150px;height:150px;border-radius:50%"></button><button class="hit av" data-k="rose" aria-label="rose" style="left:1597px;top:606px;width:150px;height:150px;border-radius:50%"></button><button class="hit av" data-k="violet" aria-label="violet" style="left:1388px;top:821px;width:150px;height:150px;border-radius:50%"></button><button class="hit av" data-k="coral" aria-label="coral" style="left:1597px;top:811px;width:150px;height:150px;border-radius:50%"></button><div class="plist" id="jList"></div><input id="jCode" maxlength="4" aria-label="Room code" autocomplete="off" autocapitalize="characters"><div id="boxes"><span>Room code</span><div class="tiles"><b></b><b></b><b></b><b></b></div></div><button class="hit" id="jGo" aria-label="Ready" style="left:1121px;top:874px;width:184px;height:71px;border-radius:36px">Ready</button></section><section id="sHow"><img class="shot" alt="" src="images1/inline/98ed2943daf9.webp"><div class="sheet2"></div><div id="slides" lang="en"><div class="slide"><h3>The game table</h3><div class="shotbox"><img alt="" src="images1/inline/57e39beef0c9.webp"><i style="left:9.9%;top:10.0%">1</i><i style="left:9.6%;top:32.2%">2</i><i style="left:12.0%;top:40.9%">3</i><i style="left:57.1%;top:18.4%">4</i></div><ul><li><i>1</i><p><b>Target card.</b> The idol every card played this round is claimed to be. Each round 5 of 45 idol pictures are picked and 1 is the Target.</p></li><li><i>2</i><p><b>Turn timer.</b> You have 20 seconds per turn. When it runs out, the game plays for you.</p></li><li><i>3</i><p><b>Your status.</b> How many cards are in your hand and how many wires are left on your bomb. Fewer wires means you are closer to exploding.</p></li><li><i>4</i><p><b>Opponents.</b> Their tags show their cards and wires. Use them to decide who looks safe to trust.</p></li></ul><p class="note">Goal: get rid of your cards without being caught, and stay alive. Everyone gets 8 cards (3 to 5 are Target) and starts with 5 wires. The deck has 50 cards, or 60 with 6 players alive. The last player who has not exploded wins.</p></div><div class="slide"><h3>Play your cards</h3><div class="shotbox"><img alt="" src="images1/inline/57e39beef0c9.webp"><i style="left:27.6%;top:50.7%">1</i><i style="left:70.8%;top:66.7%">2</i><i style="left:48.5%;top:93.3%">3</i></div><ul><li><i>1</i><p><b>Select.</b> Tap 1 to 3 cards. A selected card rises and glows. Tap it again to put it back.</p></li><li><i>2</i><p><b>Bluff.</b> Cards go down face down, so you may mix in cards that are not the Target. Nobody can see what you really played.</p></li><li><i>3</i><p><b>Press Play.</b> Your cards go to the table as the Target and the next player takes a turn.</p></li></ul><p class="note">A player with no cards left is skipped and stays safe, unless the final play is caught as a lie.</p></div><div class="slide"><h3>Call LIAR!</h3><div class="shotbox"><img alt="" src="images1/inline/57e39beef0c9.webp"><i style="left:97.9%;top:31.1%">1</i><i style="left:62.3%;top:93.3%">2</i><i style="left:55.2%;top:6.0%">3</i></div><ul><li><i>1</i><p><b>Watch the last play.</b> This panel shows who played and how many cards they claimed.</p></li><li><i>2</i><p><b>Press LIAR!</b> Do it on your turn when you do not believe the previous player. Only their last play is flipped over.</p></li><li><i>3</i><p><b>Read the message.</b> It tells you what just happened and what you can do next.</p></li></ul><p class="note">If any revealed card is not the Target, the liar is punished. If every card is true, the caller is punished instead. The punished player must cut a wire. If you are the only player with cards left, LIAR! is called automatically after 3 seconds.</p></div><div class="slide"><h3>Cut a wire</h3><div class="shotbox"><img alt="" src="images1/inline/9b94a606070d.webp"><i style="left:33.1%;top:91.6%">1</i><i style="left:50.0%;top:41.1%">2</i><i style="left:12.0%;top:40.9%">3</i></div><ul><li><i>1</i><p><b>Choose a color.</b> Tap one wire to cut it. You have 15 seconds, or one is cut for you.</p></li><li><i>2</i><p><b>Face the bomb.</b> Exactly one wire sets it off. A safe cut keeps you in the game.</p></li><li><i>3</i><p><b>Wires left.</b> Every safe cut leaves fewer wires, so the next cut is riskier.</p></li></ul><p class="note">A liar who is caught with no cards left explodes immediately, without cutting a wire.</p></div><div class="slide"><h3>Rounds and winning</h3><div class="shotbox"><img alt="" src="images1/inline/01971282fd63.webp"><i style="left:86.2%;top:17.6%">1</i><i style="left:4.7%;top:13.3%">2</i><i style="left:3.1%;top:93.3%">3</i></div><ul><li><i>1</i><p><b>New round.</b> After every LIAR! call there is a short break, then the cards are shuffled and dealt again.</p></li><li><i>2</i><p><b>New Target.</b> Check it before you play, because the idol may have changed.</p></li><li><i>3</i><p><b>Emotes.</b> Tap this button to react and try to fool your opponents.</p></li></ul><p class="note">Sudden Death: after 3 successful LIAR! calls in a row with no explosion, every survivor loses one safe wire.</p></div><div class="slide"><h3>Special cards (1 of 2)</h3><p class="spIntro">Each player gets 1 random special card, with no duplicates. Use it once, on your turn before playing. Only 1 per round for the whole table (Death Defier does not count).</p><div class="spRow"><div class="spc"><img alt="" src="images2/sp-poison.jpg"><h4>Poison Gift</h4><span class="tag">You choose</span><p>Give 1 non-Target card to an opponent. They must include it in their next play. Can’t be used on your last card.</p></div><div class="spc"><img alt="" src="images2/sp-defier.jpg"><h4>Death Defier</h4><span class="tag auto">Automatic</span><p>Survive an explosion with 1 wire and choose the new Target.</p></div><div class="spc"><img alt="" src="images2/sp-silencio.jpg"><h4>Silencio</h4><span class="tag">You choose</span><p>No one can call LIAR! on your next play. Needs 4+ cards, and you lose the protection if your play leaves you with 3 or fewer.</p></div></div></div><div class="slide"><h3>Special cards (2 of 2)</h3><p class="spIntro">Each player gets 1 random special card, with no duplicates. Use it once, on your turn before playing. Only 1 per round for the whole table (Death Defier does not count).</p><div class="spRow"><div class="spc"><img alt="" src="images2/sp-deadend.jpg"><h4>Dead End</h4><span class="tag">You choose</span><p>Remove 1 safe wire from an opponent. Can’t target a player with only 1 wire left.</p></div><div class="spc"><img alt="" src="images2/sp-deception.jpg"><h4>Grand Deception</h4><span class="tag">You choose</span><p>1 disguised non-Target card appears as the Target when revealed.</p></div><div class="spc"><img alt="" src="images2/sp-resurrection.jpg"><h4>Resurrection</h4><span class="tag">You choose</span><p>Bring back 1 eliminated player with 1 wire and as many cards as you. They can’t call LIAR! on you for 1 round. In 2-player games, gain 1 wire instead (max 5).</p></div></div></div></div><button class="arr" id="sPrev" aria-label="Previous">‹</button><button class="arr" id="sNext" aria-label="Next">›</button><div id="dots"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><button class="hit" id="hX" aria-label="Close" style="left:1548px;top:125px;width:66px;height:66px;border-radius:33px"></button><button class="hit" id="hOk" aria-label="Got it" style="left:717px;top:881px;width:486px;height:72px;border-radius:36px"></button></section><section id="sBye"><p>Thanks for playing!<br>You can now close this tab.</p><button class="hit" id="bBack" aria-label="Back to menu" style="left:0px;top:0px;width:1920px;height:1080px;border-radius:0px"></button></section><button class="hit" id="mmSnd" aria-label="Sound" style="left:1796px;top:21px;width:108px;height:108px;border-radius:54px"></button></div></div>',
  );
  var $ = function (i) {
      return document.getElementById(i);
    },
    menu = $("mainMenu"),
    stage = menu.querySelector(".stage"),
    all = function (s, f) {
      menu.querySelectorAll(s).forEach(f);
    };
  function fit() {
    var s = Math.min(menu.clientWidth / 1920, menu.clientHeight / 1080);
    stage.style.setProperty(
      "--ex",
      Math.max(0, (menu.clientWidth / s - 1920) / 2).toFixed(1) + "px",
    );
    stage.style.transform = "scale(" + s + ") translate(-960px,-540px)";
  }
  addEventListener("resize", fit);

  menu.addEventListener("pointerdown", function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    if (sndOn)
      try {
        sfx.unlock();
        sfx.pick();
      } catch (_) {}
    if (b.classList.contains("hit") && !b.classList.contains("av")) b.classList.add("dn");
    var up = function () {
      if (b.classList.contains("dn")) {
        b.classList.remove("dn");
      }
      removeEventListener("pointerup", up);
      removeEventListener("pointercancel", up);
    };
    addEventListener("pointerup", up);
    addEventListener("pointercancel", up);
  });
  var E = {
      sMain: [
        "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAQ4CAIAAAChZOrsAAAB0ElEQVR4nO2a0a7DIAiGwcP7v/HKrk4CzTCoOLWjd19Qx6rCLxb5dcH/U0A8CohNC6Cnme6DpgXYsPSMdiYQMzuarYeeyXoaEJ4yWcyejZ7gXtc9cccemoDxsyXhl4D4OiOgHAMEEPhGlcQhNrezDA5q1yt3CFCB6sNGHzV0RUqJ4RR8K0D652eao6dIqfXZzN4yao3emqkFC2MCg5CLo9mjIXhncbumCPbAp5GI4SVhbNN2CTOnowB/EkJj1eAA92mUGaM9DKq9rS2XZYlNBbHvYL2j96AqLMXWBxo8iVIlPXsz9aTdYCk1L/H3TUnwn3MV1rSYs0+HPZOFzjmdlXa9B2nALE2Y4NRiw0Pb0f925AkN0cXVbOrrzSLmqnU979hnW9q1C6F0FBekqaeBXdtY79u3Yu/6kNapYbdd/rFibmr5bKLqRJrk6MTo3znAJUG+UbbOWeZpqvo7RYKzz4qzDIsaytbLP7J+sP4QmdA5c7EFr4d9BZKQ0AA7q2g7TQ2nj2p501P4rAaUsVxf9aDZUvWgOJolJCQkJDwKYlX0TEcRi6PZeiA45EtZdcFX0yHmrSLr4ogxmr7/UfILfVeM5r1mQkJCQiPsXJhO2AHehJ9+keD8XwQAAAAASUVORK5CYII=",
        "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAQ4CAIAAAChZOrsAAACQUlEQVR4nO1aW27EMAg0Kfc/RU/Se23oV1VjLdHEHsekzf6hYMTyGgwW+/wqP7+tVD+Q0FL2IQHDhJoZpKgFX3qk+TMCsT0E7B+V817IHHzrCS1GzFMV+Y15LbK9Z1ti0bgi+RArYvWZjqy303+bGy5qkE9VoMr3EFMhBwQJlA1EszrI4fzxuR0IcCkT548Wk/dfDjM4OOO+xGzXxQFV2rw2okdRrayLSjs4Awbs00oxsL7OEmGicxMHkbeXAD9YQwh5aq9JornVhZtMXG9fF/7lgynaxprGQ63TSpvprHnNqQvYA8yiauByrr1whIqG0sIzD7GqqGIuAWHXXaTXWyc2lfvbvsLuFVtXlggE1RNNRW49EivqBPgpDlVr9IZsW3TTw9QZ1vo2A7z1BD1CaiKcH4i78YO1N4qqBPDh+4Pq43oHJzNVj7R2eDVYHBzoJYbqh7grkTmquBk8sUQ3zWleiz5EKWpyGtHxONgAtr6AZUojg55AFvX3OWzmMHM8A2+6qj8Xa23ns14l2k21BSUU4M7swWzQr5obL0Rs3qfYDRllg1ZyWuT0iwFUA3A4sn7B14El4GK0PTP2OmNm5eNueRL3O1dVctCicJZUbOtTZo152e3kvA4FfbdxXjSGgPj8GpIGX8sRti7R7Aczs0aityG8Daj7kttY9D7L7vtYlCotjKp0ryaY0q6CqT9NtM+j6tiJb3rDo2Qm8KPYGG5wrytPjshbq/7P1LAnyIfhMLfr/YoxraKX4SnVBkvqzjfcopHMT4ihwgAAAABJRU5ErkJggg==",
      ],
      sHost: [
        "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAQ4CAIAAAChZOrsAAAB0ElEQVR4nO2a0a7DIAiGwcP7v/HKrk4CzTCoOLWjd19Qx6rCLxb5dcH/U0A8CohNC6Cnme6DpgXYsPSMdiYQMzuarYeeyXoaEJ4yWcyejZ7gXtc9cccemoDxsyXhl4D4OiOgHAMEEPhGlcQhNrezDA5q1yt3CFCB6sNGHzV0RUqJ4RR8K0D652eao6dIqfXZzN4yao3emqkFC2MCg5CLo9mjIXhncbumCPbAp5GI4SVhbNN2CTOnowB/EkJj1eAA92mUGaM9DKq9rS2XZYlNBbHvYL2j96AqLMXWBxo8iVIlPXsz9aTdYCk1L/H3TUnwn3MV1rSYs0+HPZOFzjmdlXa9B2nALE2Y4NRiw0Pb0f925AkN0cXVbOrrzSLmqnU979hnW9q1C6F0FBekqaeBXdtY79u3Yu/6kNapYbdd/rFibmr5bKLqRJrk6MTo3znAJUG+UbbOWeZpqvo7RYKzz4qzDIsaytbLP7J+sP4QmdA5c7EFr4d9BZKQ0AA7q2g7TQ2nj2p501P4rAaUsVxf9aDZUvWgOJolJCQkJDwKYlX0TEcRi6PZeiA45EtZdcFX0yHmrSLr4ogxmr7/UfILfVeM5r1mQkJCQiPsXJhO2AHehJ9+keD8XwQAAAAASUVORK5CYII=",
        "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAQ4CAIAAAChZOrsAAACQUlEQVR4nO1aW27EMAg0Kfc/RU/Se23oV1VjLdHEHsekzf6hYMTyGgwW+/wqP7+tVD+Q0FL2IQHDhJoZpKgFX3qk+TMCsT0E7B+V817IHHzrCS1GzFMV+Y15LbK9Z1ti0bgi+RArYvWZjqy303+bGy5qkE9VoMr3EFMhBwQJlA1EszrI4fzxuR0IcCkT548Wk/dfDjM4OOO+xGzXxQFV2rw2okdRrayLSjs4Awbs00oxsL7OEmGicxMHkbeXAD9YQwh5aq9JornVhZtMXG9fF/7lgynaxprGQ63TSpvprHnNqQvYA8yiauByrr1whIqG0sIzD7GqqGIuAWHXXaTXWyc2lfvbvsLuFVtXlggE1RNNRW49EivqBPgpDlVr9IZsW3TTw9QZ1vo2A7z1BD1CaiKcH4i78YO1N4qqBPDh+4Pq43oHJzNVj7R2eDVYHBzoJYbqh7grkTmquBk8sUQ3zWleiz5EKWpyGtHxONgAtr6AZUojg55AFvX3OWzmMHM8A2+6qj8Xa23ns14l2k21BSUU4M7swWzQr5obL0Rs3qfYDRllg1ZyWuT0iwFUA3A4sn7B14El4GK0PTP2OmNm5eNueRL3O1dVctCicJZUbOtTZo152e3kvA4FfbdxXjSGgPj8GpIGX8sRti7R7Aczs0aityG8Daj7kttY9D7L7vtYlCotjKp0ryaY0q6CqT9NtM+j6tiJb3rDo2Qm8KPYGG5wrytPjshbq/7P1LAnyIfhMLfr/YoxraKX4SnVBkvqzjfcopHMT4ihwgAAAABJRU5ErkJggg==",
      ],
      sJoin: [
        "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAQ4CAIAAAChZOrsAAAB0ElEQVR4nO2a0a7DIAiGwcP7v/HKrk4CzTCoOLWjd19Qx6rCLxb5dcH/U0A8CohNC6Cnme6DpgXYsPSMdiYQMzuarYeeyXoaEJ4yWcyejZ7gXtc9cccemoDxsyXhl4D4OiOgHAMEEPhGlcQhNrezDA5q1yt3CFCB6sNGHzV0RUqJ4RR8K0D652eao6dIqfXZzN4yao3emqkFC2MCg5CLo9mjIXhncbumCPbAp5GI4SVhbNN2CTOnowB/EkJj1eAA92mUGaM9DKq9rS2XZYlNBbHvYL2j96AqLMXWBxo8iVIlPXsz9aTdYCk1L/H3TUnwn3MV1rSYs0+HPZOFzjmdlXa9B2nALE2Y4NRiw0Pb0f925AkN0cXVbOrrzSLmqnU979hnW9q1C6F0FBekqaeBXdtY79u3Yu/6kNapYbdd/rFibmr5bKLqRJrk6MTo3znAJUG+UbbOWeZpqvo7RYKzz4qzDIsaytbLP7J+sP4QmdA5c7EFr4d9BZKQ0AA7q2g7TQ2nj2p501P4rAaUsVxf9aDZUvWgOJolJCQkJDwKYlX0TEcRi6PZeiA45EtZdcFX0yHmrSLr4ogxmr7/UfILfVeM5r1mQkJCQiPsXJhO2AHehJ9+keD8XwQAAAAASUVORK5CYII=",
        "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAQ4CAIAAAChZOrsAAACQUlEQVR4nO1aW27EMAg0Kfc/RU/Se23oV1VjLdHEHsekzf6hYMTyGgwW+/wqP7+tVD+Q0FL2IQHDhJoZpKgFX3qk+TMCsT0E7B+V817IHHzrCS1GzFMV+Y15LbK9Z1ti0bgi+RArYvWZjqy303+bGy5qkE9VoMr3EFMhBwQJlA1EszrI4fzxuR0IcCkT548Wk/dfDjM4OOO+xGzXxQFV2rw2okdRrayLSjs4Awbs00oxsL7OEmGicxMHkbeXAD9YQwh5aq9JornVhZtMXG9fF/7lgynaxprGQ63TSpvprHnNqQvYA8yiauByrr1whIqG0sIzD7GqqGIuAWHXXaTXWyc2lfvbvsLuFVtXlggE1RNNRW49EivqBPgpDlVr9IZsW3TTw9QZ1vo2A7z1BD1CaiKcH4i78YO1N4qqBPDh+4Pq43oHJzNVj7R2eDVYHBzoJYbqh7grkTmquBk8sUQ3zWleiz5EKWpyGtHxONgAtr6AZUojg55AFvX3OWzmMHM8A2+6qj8Xa23ns14l2k21BSUU4M7swWzQr5obL0Rs3qfYDRllg1ZyWuT0iwFUA3A4sn7B14El4GK0PTP2OmNm5eNueRL3O1dVctCicJZUbOtTZo152e3kvA4FfbdxXjSGgPj8GpIGX8sRti7R7Aczs0aityG8Daj7kttY9D7L7vtYlCotjKp0ryaY0q6CqT9NtM+j6tiJb3rDo2Qm8KPYGG5wrytPjshbq/7P1LAnyIfhMLfr/YoxraKX4SnVBkvqzjfcopHMT4ihwgAAAABJRU5ErkJggg==",
      ],
      sHow: [
        "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAQ4CAIAAAChZOrsAAAB0ElEQVR4nO2a0a7DIAiGwcP7v/HKrk4CzTCoOLWjd19Qx6rCLxb5dcH/U0A8CohNC6Cnme6DpgXYsPSMdiYQMzuarYeeyXoaEJ4yWcyejZ7gXtc9cccemoDxsyXhl4D4OiOgHAMEEPhGlcQhNrezDA5q1yt3CFCB6sNGHzV0RUqJ4RR8K0D652eao6dIqfXZzN4yao3emqkFC2MCg5CLo9mjIXhncbumCPbAp5GI4SVhbNN2CTOnowB/EkJj1eAA92mUGaM9DKq9rS2XZYlNBbHvYL2j96AqLMXWBxo8iVIlPXsz9aTdYCk1L/H3TUnwn3MV1rSYs0+HPZOFzjmdlXa9B2nALE2Y4NRiw0Pb0f925AkN0cXVbOrrzSLmqnU979hnW9q1C6F0FBekqaeBXdtY79u3Yu/6kNapYbdd/rFibmr5bKLqRJrk6MTo3znAJUG+UbbOWeZpqvo7RYKzz4qzDIsaytbLP7J+sP4QmdA5c7EFr4d9BZKQ0AA7q2g7TQ2nj2p501P4rAaUsVxf9aDZUvWgOJolJCQkJDwKYlX0TEcRi6PZeiA45EtZdcFX0yHmrSLr4ogxmr7/UfILfVeM5r1mQkJCQiPsXJhO2AHehJ9+keD8XwQAAAAASUVORK5CYII=",
        "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAQ4CAIAAAChZOrsAAACQUlEQVR4nO1aW27EMAg0Kfc/RU/Se23oV1VjLdHEHsekzf6hYMTyGgwW+/wqP7+tVD+Q0FL2IQHDhJoZpKgFX3qk+TMCsT0E7B+V817IHHzrCS1GzFMV+Y15LbK9Z1ti0bgi+RArYvWZjqy303+bGy5qkE9VoMr3EFMhBwQJlA1EszrI4fzxuR0IcCkT548Wk/dfDjM4OOO+xGzXxQFV2rw2okdRrayLSjs4Awbs00oxsL7OEmGicxMHkbeXAD9YQwh5aq9JornVhZtMXG9fF/7lgynaxprGQ63TSpvprHnNqQvYA8yiauByrr1whIqG0sIzD7GqqGIuAWHXXaTXWyc2lfvbvsLuFVtXlggE1RNNRW49EivqBPgpDlVr9IZsW3TTw9QZ1vo2A7z1BD1CaiKcH4i78YO1N4qqBPDh+4Pq43oHJzNVj7R2eDVYHBzoJYbqh7grkTmquBk8sUQ3zWleiz5EKWpyGtHxONgAtr6AZUojg55AFvX3OWzmMHM8A2+6qj8Xa23ns14l2k21BSUU4M7swWzQr5obL0Rs3qfYDRllg1ZyWuT0iwFUA3A4sn7B14El4GK0PTP2OmNm5eNueRL3O1dVctCicJZUbOtTZo152e3kvA4FfbdxXjSGgPj8GpIGX8sRti7R7Aczs0aityG8Daj7kttY9D7L7vtYlCotjKp0ryaY0q6CqT9NtM+j6tiJb3rDo2Qm8KPYGG5wrytPjshbq/7P1LAnyIfhMLfr/YoxraKX4SnVBkvqzjfcopHMT4ihwgAAAABJRU5ErkJggg==",
      ],
    },
    cur = "sMain";

  (function () {
    var sh = menu.querySelector(".shot"),
      bg = menu.querySelector(".bgi");
    if (sh && bg) bg.style.backgroundImage = 'url("' + sh.getAttribute("src") + '")';
  })();
  function page(id) {
    cur = id;
    if (id !== "sHost" && id !== "sJoin") stop();
    all("section", function (e) {
      e.classList.toggle("on", e.id === id);
    });
  }
  var shown = 5,
    fresh = -1,
    timer = 0,
    code = "";
  var A = window.KPL_AV || {};

  all(".av", function (b) {
    var nm = (window.KPL_NAME || {})[b.dataset.k];
    if (!nm) return;
    b.setAttribute("aria-label", nm);
    b.title = nm;
    var s = document.createElement("span");
    s.className = "avN";
    s.textContent = nm;
    b.appendChild(s);
  });

  all(".ttl .w", function (w) {
    var u = 'url("' + w.querySelector("img").src + '")';
    w.querySelector(".shine").style.webkitMaskImage = u;
    w.querySelector(".shine").style.maskImage = u;
  });
  (window.__ldWait || Promise.resolve()).then(function () {
    menu.classList.add("go");
  });

  var lastRoster = {};
  function onlineCards(id) {
    var O = window.ONL,
      P =
        O.players && O.players.length
          ? O.players
          : [
              {
                name: ($("pName") && $("pName").value) || "You",
                kind: window.MYKIND || "mint",
                you: true,
                host: cur === "sHost",
              },
            ],
      h = "",
      sig = JSON.stringify(P);
    if (lastRoster[id] === sig) return;
    lastRoster[id] = sig;
    for (var i = 0; i < 6; i++) {
      var q = P[i];
      if (!q) {
        h +=
          '<button class="pc empty wait" data-i="' +
          (i + 1) +
          '"><span class="plus"></span><span><b>Waiting...</b></span></button>';
        continue;
      }
      h +=
        '<button class="pc' +
        (q.you ? " me" : "") +
        (q.host ? "" : q.ready ? " rdy" : " nr") +
        '" data-i="' +
        (i + 1) +
        '" style="animation-delay:' +
        i * 60 +
        'ms"><img alt="" src="' +
        (A[q.kind] || A.mint) +
        '"><span><b></b><small>' +
        (q.host
          ? q.you
            ? "You · Host"
            : "Host"
          : (q.you ? "You · " : "") + (q.ready ? "Ready" : "Not ready")) +
        "</small></span></button>";
    }
    $(id).innerHTML = h;
    $(id)
      .querySelectorAll(".pc:not(.empty) b")
      .forEach(function (b, k) {
        b.textContent = P[k].name;
      });
  }
  function cards(id, join) {
    if (window.ONL) return onlineCards(id);
    var me = window.MYKIND || "mint",
      bots = ["mint", "lime", "lilac", "rose", "violet", "coral"].filter(function (k) {
        return k !== me;
      }),
      h = "",
      b = 0,
      my = join ? 4 : 1,
      nm = ($("pName") && $("pName").value) || "You";
    for (var i = 1; i <= 6; i++) {
      var mine = i === my,
        idx = mine ? -1 : b++;
      if (!mine && i <= n && idx >= shown) {
        h +=
          '<button class="pc empty wait" data-i="' +
          i +
          '"><span class="plus"></span><span><b>Waiting...</b></span></button>';
        continue;
      }
      if (i > n && !mine) {
        h +=
          '<button class="pc empty" data-i="' +
          i +
          '"><span class="plus">+</span><span><b>Empty seat</b><small>Tap to add</small></span></button>';
        continue;
      }
      var k = mine ? me : bots[idx],
        t = mine ? (join ? "You" : "You · Host") : join && i === 1 ? "Host" : "Bot";
      h +=
        '<button class="pc' +
        (mine ? " me" : "") +
        (idx === fresh ? " new" : "") +
        '" data-i="' +
        i +
        '" style="animation-delay:' +
        i * 60 +
        'ms"><img alt="" src="' +
        A[k] +
        '"><span><b></b><small>' +
        t +
        "</small></span></button>";
    }
    $(id).innerHTML = h;
    var nodes = $(id).querySelectorAll(".pc:not(.empty)");
    nodes.forEach(function (c) {
      var i = +c.dataset.i;
      c.querySelector("b").textContent =
        i === my
          ? nm
          : (window.KPL_NAME && window.KPL_NAME[bots[i < my ? i - 1 : i - 2]]) ||
            PEOPLE[i < my ? i - 1 : i - 2][0];
    });
  }
  function mark2() {
    cards("hList", false);
    cards("jList", true);

    var taken = {};
    if (window.ONL && window.ONL.inRoom)
      (window.ONL.players || []).forEach(function (q) {
        if (q && q.kind && !q.you) taken[q.kind] = q.name;
      });
    all(".av", function (b) {
      var on = b.dataset.k === window.MYKIND,
        by = taken[b.dataset.k];
      b.classList.toggle("on", on);
      b.classList.toggle("taken", !!by && !on);
      b.disabled = !!by && !on;
      b.title =
        by && !on ? by + " picked this idol" : (window.KPL_NAME || {})[b.dataset.k] || b.dataset.k;
      b.style.backgroundImage = "url(" + A[b.dataset.k] + ")";
    });
  }
  function stop() {
    clearInterval(timer);
    fresh = -1;
  }
  function arrive() {
    stop();
    if (window.ONL) {
      mark2();
      return;
    }
    shown = 0;
    mark2();
    timer = setInterval(function () {
      if (shown >= n - 1) {
        shown = 5;
        stop();
        return;
      }
      fresh = shown++;
      mark2();
      if (sndOn)
        try {
          sfx.pick();
        } catch (_) {}
    }, 480);
  }
  function host() {
    if (cur === "sHost") return;
    code = (Math.random().toString(36) + "0000").slice(2, 6).toUpperCase();
    window.KPL_CODE($("hCode"), code);
    page("sHost");
    arrive();
  }
  function join() {
    if (cur === "sJoin") return;
    n = 6;
    page("sJoin");
    typed();
  }
  function typed() {
    var i = $("jCode"),
      v = i.value
        .toUpperCase()
        .replace(/[^A-Z0-9]/g, "")
        .slice(0, 4);
    i.value = v;
    all("#boxes b", function (b, k) {
      b.textContent = v[k] || "";
      b.classList.toggle("at", k === v.length);
    });
    if (v.length === 4) arrive();
    else {
      stop();
      shown = 0;
      mark2();
    }
  }
  try {
    window.MYKIND = window.KPL_LS
      ? window.KPL_LS.get("kpl_kind", "")
      : localStorage.getItem("kpl_kind");
  } catch (_) {}
  window.MYKIND = window.MYKIND || "mint";
  all(".av", function (b) {
    b.onclick = function () {
      if (b.disabled) return;
      window.MYKIND = b.dataset.k;
      if (window.KPL_LS) window.KPL_LS.set("kpl_kind", b.dataset.k);
      else
        try {
          localStorage.setItem("kpl_kind", b.dataset.k);
        } catch (_) {}
      mark2();
    };
  });
  $("hList").onclick = function (e) {
    var c = e.target.closest(".pc");
    if (!c || +c.dataset.i === 1 || c.classList.contains("wait")) return;
    stop();
    shown = 5;
    var i = +c.dataset.i;
    n = c.classList.contains("empty") ? i : Math.max(2, i - 1);
    mark2();
  };
  function names(v) {
    all(".nm", function (i) {
      i.value = v;
      i.classList.toggle("filled", !!v);
    });
  }
  all(".nm", function (i) {
    i.oninput = function () {
      var v = i.value,
        p = $("pName");
      names(v);
      if (p) {
        p.value = v;
        p.dispatchEvent(new Event("input", { bubbles: true }));
      }
      all(".pc.me b", function (b) {
        b.textContent = v || "You";
      });
    };
  });
  $("jCode").oninput = typed;
  function snd() {
    $("mmSnd").classList.toggle("mute", !sndOn);
  }
  $("mmSnd").onclick = function () {
    $("snd").click();
    snd();
  };
  function home() {
    page("sMain");
  }
  $("mmPlay").onclick = host;
  $("hc").onclick = $("jc").onclick = host;
  $("hj").onclick = $("jj").onclick = join;
  ["hb", "jb", "hX", "hOk", "bBack"].forEach(function (i) {
    $(i).onclick = home;
  });
  var si = 0;
  function slide(i) {
    var n = document.querySelectorAll("#slides .slide").length || 7;
    si = (i + n) % n;
    all(".slide", function (e, k) {
      e.classList.toggle("on", k === si);
    });
    all("#dots i", function (e, k) {
      e.classList.toggle("on", k === si);
    });
  }
  $("sPrev").onclick = function () {
    slide(si - 1);
  };
  $("sNext").onclick = function () {
    slide(si + 1);
  };
  var counting = false;
  function countdown(go) {
    if (counting) return;
    counting = true;
    var c = document.createElement("div"),
      k = 3;
    c.id = "cd";
    menu.appendChild(c);
    document.documentElement.classList.add("kpl-counting");
    (function tick() {
      if (k < 0) {
        c.remove();
        counting = false;
        document.documentElement.classList.remove("kpl-counting");
        go();
        return;
      }
      c.innerHTML = "<b>" + (k || "GO!") + "</b>";
      if (sndOn)
        try {
          sfx.unlock();
          sfx.pick();
        } catch (_) {}
      k--;
      setTimeout(tick, k < 0 ? 550 : 800);
    })();
  }
  $("mmHow").onclick = function () {
    openHow();
  };
  $("mmQuit").onclick = function () {
    window.close();
    page("sBye");
  };
  function show() {
    var p = $("pName");
    names(p ? p.value : "");
    snd();
    home();
    menu.classList.add("show");
    window.__inMenu = true;
    fit();
  }
  function begin() {
    menu.classList.remove("show");
    window.__inMenu = false;
    PAUSED = false;
    $("pauseUI").classList.remove("show");
    $("resultUI").classList.remove("show");
    turn = 0;
    build();
    startGame();
    if (window.__playGo) {
      var g = window.__playGo;
      window.__playGo = null;
      g();
    }
  }
  $("hGo").onclick = function () {
    stop();
    shown = 5;
    mark2();
    countdown(begin);
  };
  $("jGo").onclick = function () {
    if ($("jCode").value.length < 4) {
      var x = $("boxes");
      x.classList.remove("shake");
      void x.offsetWidth;
      x.classList.add("shake");
      $("jCode").focus();
      return;
    }
    stop();
    shown = 5;
    mark2();
    countdown(begin);
  };
  window.goMenu = show;
  window.__kplMark = function () {
    lastRoster = {};
    mark2();
  };
  show();
})();
