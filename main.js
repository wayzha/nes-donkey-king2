let gameEngine;
let inputState = {
  left: false,
  right: false,
  up: false,
  down: false,
  jump: false,
  start: false
};

let lastJumpState = false;

function handleKeyDown(e) {
  if (e.code === 'ArrowLeft') inputState.left = true;
  if (e.code === 'ArrowRight') inputState.right = true;
  if (e.code === 'ArrowUp') inputState.up = true;
  if (e.code === 'ArrowDown') inputState.down = true;
  if (e.code === 'Space' && !lastJumpState) {
    inputState.jump = true;
    lastJumpState = true;
  }
  if (e.code === 'Enter') inputState.start = true;
}

function handleKeyUp(e) {
  if (e.code === 'ArrowLeft') inputState.left = false;
  if (e.code === 'ArrowRight') inputState.right = false;
  if (e.code === 'ArrowUp') inputState.up = false;
  if (e.code === 'ArrowDown') inputState.down = false;
  if (e.code === 'Space') lastJumpState = false;
  if (e.code === 'Enter') inputState.start = false;
}

window.addEventListener('keydown', handleKeyDown);
window.addEventListener('keyup', handleKeyUp);

function render(ctx, engine) {
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
  
  SpriteRenderer.drawPlatforms(ctx, engine.platforms);
  SpriteRenderer.drawLadders(ctx, engine.ladders);
  
  SpriteRenderer.drawDK(ctx);
  SpriteRenderer.drawPauline(ctx);
  
  for (const enemy of engine.enemies) {
    SpriteRenderer.drawEnemy(ctx, enemy);
  }
  
  SpriteRenderer.drawMario(ctx, engine.mario, engine.mario.animFrame);
  
  ctx.fillStyle = '#00FF00';
  ctx.font = '8px Arial';
  ctx.fillText(`SCORE: ${engine.score}`, 8, 10);
  ctx.fillText(`LIVES: ${engine.mario.lives}`, 8, 20);
  ctx.fillText(`BONUS: ${Math.max(0, Math.floor(engine.bonusCounter / 100))}`, 8, 30);
}

function renderTitle(ctx) {
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
  
  ctx.fillStyle = '#FF0000';
  ctx.font = 'bold 20px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('DONKEY KONG', CANVAS_W / 2, 60);
  
  ctx.fillStyle = '#FFFF00';
  ctx.font = '14px Arial';
  ctx.fillText('大金刚', CANVAS_W / 2, 90);
  
  ctx.fillStyle = '#00FFFF';
  ctx.font = '12px Arial';
  ctx.fillText('Press ENTER to Start', CANVAS_W / 2, 150);
  
  ctx.fillStyle = '#808080';
  ctx.font = '10px Arial';
  ctx.fillText('Arrow Keys: Move', CANVAS_W / 2, 180);
  ctx.fillText('Space: Jump', CANVAS_W / 2, 195);
}

function renderGameOver(ctx) {
  ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
  
  ctx.fillStyle = '#FF0000';
  ctx.font = 'bold 20px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('GAME OVER', CANVAS_W / 2, CANVAS_H / 2 - 20);
  
  ctx.fillStyle = '#FFFF00';
  ctx.font = '14px Arial';
  ctx.fillText(`FINAL SCORE: ${gameEngine.score}`, CANVAS_W / 2, CANVAS_H / 2 + 20);
  
  ctx.fillStyle = '#00FFFF';
  ctx.font = '12px Arial';
  ctx.fillText('Press ENTER to Restart', CANVAS_W / 2, CANVAS_H / 2 + 50);
}

function renderLevelComplete(ctx) {
  ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
  
  ctx.fillStyle = '#00FF00';
  ctx.font = 'bold 20px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('LEVEL COMPLETE!', CANVAS_W / 2, CANVAS_H / 2 - 20);
  
  ctx.fillStyle = '#FFFF00';
  ctx.font = '14px Arial';
  ctx.fillText(`SCORE: ${gameEngine.score}`, CANVAS_W / 2, CANVAS_H / 2 + 20);
  
  ctx.fillStyle = '#00FFFF';
  ctx.font = '12px Arial';
  ctx.fillText('Press ENTER to Continue', CANVAS_W / 2, CANVAS_H / 2 + 50);
}

function update() {
  if (gameEngine.state === GameState.TITLE) {
    if (inputState.start) {
      gameEngine.state = GameState.PLAYING;
      gameEngine.mario.lives = 3;
      gameEngine.score = 0;
      gameEngine.setupLevel();
      audioManager.playStartSound();
      inputState.start = false;
    }
  } else if (gameEngine.state === GameState.GAME_OVER) {
    if (inputState.start) {
      gameEngine = new GameEngine();
      gameEngine.state = GameState.TITLE;
      inputState.start = false;
    }
  } else if (gameEngine.state === GameState.LEVEL_COMPLETE) {
    if (inputState.start) {
      gameEngine.level++;
      gameEngine.barrelSpawnInterval = Math.max(80, gameEngine.barrelSpawnInterval - 20);
      gameEngine.setupLevel();
      gameEngine.state = GameState.PLAYING;
      audioManager.playWinSound();
      inputState.start = false;
    }
  } else if (gameEngine.state === GameState.DYING) {
    if (gameEngine.mario.lives < 0) {
      gameEngine.state = GameState.GAME_OVER;
    } else {
      gameEngine.state = GameState.PLAYING;
    }
  } else if (gameEngine.state === GameState.PLAYING) {
    gameEngine.update(inputState);
    
    if (gameEngine.mario.onGround && inputState.jump) {
      audioManager.playJumpSound();
      inputState.jump = false;
    }
  }
  
  inputState.jump = false;
  inputState.start = false;
}

function draw() {
  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');
  
  if (gameEngine.state === GameState.TITLE) {
    renderTitle(ctx);
  } else if (gameEngine.state === GameState.GAME_OVER) {
    render(ctx, gameEngine);
    renderGameOver(ctx);
  } else if (gameEngine.state === GameState.LEVEL_COMPLETE) {
    render(ctx, gameEngine);
    renderLevelComplete(ctx);
  } else {
    render(ctx, gameEngine);
  }
}

function gameLoop() {
  update();
  draw();
  requestAnimationFrame(gameLoop);
}

window.addEventListener('load', () => {
  audioManager.init();
  gameEngine = new GameEngine();
  gameEngine.state = GameState.TITLE;
  gameLoop();
});
