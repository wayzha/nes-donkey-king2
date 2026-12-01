const CANVAS_W = 256;
const CANVAS_H = 240;
const TILE_SIZE = 8;

const GRAVITY = 0.3;
const JUMP_POWER = -6;
const MOVE_SPEED = 1.5;
const CLIMB_SPEED = 1.2;

const GameState = {
  TITLE: 'title',
  PLAYING: 'playing',
  DYING: 'dying',
  LEVEL_COMPLETE: 'levelComplete',
  GAME_OVER: 'gameOver'
};

class GameObject {
  constructor(x, y, w, h) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.vx = 0;
    this.vy = 0;
  }
  
  bounds() {
    return {
      left: this.x,
      right: this.x + this.w,
      top: this.y,
      bottom: this.y + this.h
    };
  }
  
  intersects(other) {
    const a = this.bounds();
    const b = other.bounds();
    return !(a.right <= b.left || a.left >= b.right ||
             a.bottom <= b.top || a.top >= b.bottom);
  }
}

class Mario extends GameObject {
  constructor() {
    super(48, 200, 12, 16);
    this.facing = 1;
    this.onGround = false;
    this.onLadder = false;
    this.climbing = false;
    this.jumping = false;
    this.hasHammer = false;
    this.hammerTime = 0;
    this.animFrame = 0;
    this.animTimer = 0;
    this.lives = 3;
    this.invincible = 0;
    this.platformIndex = 0;
  }
  
  update(input, platforms, ladders) {
    this.onGround = false;
    this.onLadder = false;
    
    const left = input.left;
    const right = input.right;
    const up = input.up;
    const down = input.down;
    const jump = input.jump;
    
    if (this.hammerTime > 0) {
      this.hammerTime--;
      if (this.hammerTime <= 0) {
        this.hasHammer = false;
      }
    }
    
    if (this.climbing) {
      this.vx = 0;
      this.vy = 0;
      if (up) this.y -= CLIMB_SPEED;
      if (down) this.y += CLIMB_SPEED;
    } else {
      this.vy += GRAVITY;
      
      if (left) {
        this.vx = -MOVE_SPEED;
        this.facing = -1;
      } else if (right) {
        this.vx = MOVE_SPEED;
        this.facing = 1;
      } else {
        this.vx = 0;
      }
      
      if (jump && this.onGround) {
        this.vy = JUMP_POWER;
        this.onGround = false;
      }
    }
    
    this.x += this.vx;
    this.y += this.vy;
    
    this.checkPlatformCollision(platforms);
    this.checkLadderCollision(ladders);
    this.checkBounds();
    
    this.animTimer++;
    if (this.animTimer > 4) {
      this.animTimer = 0;
      this.animFrame = (this.animFrame + 1) % 4;
    }
    
    if (this.invincible > 0) this.invincible--;
  }
  
  checkPlatformCollision(platforms) {
    for (let i = 0; i < platforms.length; i++) {
      const p = platforms[i];
      const platformY = p.y - this.h;
      
      if (this.vy >= 0 && this.y + this.h <= p.y + 4 &&
          this.y + this.vy + this.h > platformY &&
          this.x + this.w > p.x1 && this.x < p.x2) {
        this.y = platformY;
        this.vy = 0;
        this.onGround = true;
        this.platformIndex = i;
      }
    }
    
    if (this.y > CANVAS_H) {
      this.die();
    }
  }
  
  checkLadderCollision(ladders) {
    for (const ladder of ladders) {
      if (!ladder.broken) {
        const ladderCenterX = ladder.x + 4;
        const dx = Math.abs((this.x + this.w / 2) - ladderCenterX);
        
        if (dx < 6 && this.y + this.h > ladder.y2 && this.y < ladder.y1 + 8) {
          this.onLadder = true;
        }
      }
    }
  }
  
  checkBounds() {
    if (this.x < 0) this.x = 0;
    if (this.x + this.w > CANVAS_W) this.x = CANVAS_W - this.w;
  }
  
  die() {
    this.lives--;
    if (this.lives < 0) {
      return 'gameOver';
    }
    this.reset();
    return 'dying';
  }
  
  reset() {
    this.x = 48;
    this.y = 200;
    this.vx = 0;
    this.vy = 0;
    this.onGround = false;
    this.climbing = false;
    this.onLadder = false;
    this.invincible = 120;
  }
}

class Enemy extends GameObject {
  constructor(x, y, type) {
    super(x, y, 12, 12);
    this.type = type;
    this.platformIndex = 0;
    this.direction = 1;
    this.animFrame = 0;
    this.animTimer = 0;
  }
  
  update(platforms) {
    this.vy += GRAVITY;
    
    if (this.type === 'barrel') {
      this.vx = this.direction * 1.5;
    } else if (this.type === 'fire') {
      this.vx = this.direction * 1;
      this.vy = Math.sin(this.animTimer * 0.1) * 0.5;
    }
    
    this.x += this.vx;
    this.y += this.vy;
    
    this.checkPlatformCollision(platforms);
    
    this.animTimer++;
    if (this.animTimer > 6) {
      this.animTimer = 0;
      this.animFrame = (this.animFrame + 1) % 2;
    }
    
    if (this.y > CANVAS_H) {
      return false;
    }
    return true;
  }
  
  checkPlatformCollision(platforms) {
    const p = platforms[this.platformIndex];
    const platformY = p.y - this.h;
    
    if (this.vy >= 0 && this.y + this.h <= p.y + 4 &&
        this.y + this.vy + this.h > platformY) {
      if (this.x + this.w > p.x1 && this.x < p.x2) {
        this.y = platformY;
        this.vy = 0;
      }
    }
    
    if (this.x + this.w < p.x1 || this.x > p.x2) {
      this.direction *= -1;
      if (this.platformIndex > 0) {
        this.platformIndex--;
      }
    }
  }
}

class GameEngine {
  constructor() {
    this.state = GameState.TITLE;
    this.score = 0;
    this.highScore = 0;
    this.level = 1;
    this.bonusTime = 5000;
    this.bonusCounter = 5000;
    this.frameCount = 0;
    
    this.mario = new Mario();
    this.enemies = [];
    this.barrelSpawnCounter = 0;
    this.barrelSpawnInterval = 180;
    
    this.setupLevel();
  }
  
  setupLevel() {
    this.platforms = [
      { x1: 0, x2: 256, y: 232, slope: 0 },
      { x1: 16, x2: 240, y: 196, slope: 0.03 },
      { x1: 16, x2: 240, y: 160, slope: -0.03 },
      { x1: 16, x2: 240, y: 124, slope: 0.03 },
      { x1: 16, x2: 240, y: 88, slope: -0.03 },
      { x1: 48, x2: 180, y: 52, slope: 0 }
    ];
    
    this.ladders = [
      { x: 115, y1: 185, y2: 232, broken: false },
      { x: 200, y1: 185, y2: 232, broken: false },
      { x: 48, y1: 149, y2: 196, broken: false },
      { x: 170, y1: 149, y2: 196, broken: true },
      { x: 200, y1: 113, y2: 160, broken: false },
      { x: 100, y1: 113, y2: 160, broken: true },
      { x: 48, y1: 77, y2: 124, broken: false },
      { x: 155, y1: 77, y2: 124, broken: false },
      { x: 100, y1: 41, y2: 88, broken: false }
    ];
    
    this.enemies = [];
    this.mario.reset();
  }
  
  update(input) {
    if (this.state === GameState.TITLE) {
      if (input.start) {
        this.state = GameState.PLAYING;
        this.mario.lives = 3;
        this.score = 0;
        this.setupLevel();
      }
      return;
    }
    
    if (this.state !== GameState.PLAYING) return;
    
    this.frameCount++;
    
    this.mario.update(input, this.platforms, this.ladders);
    
    for (let i = this.enemies.length - 1; i >= 0; i--) {
      if (!this.enemies[i].update(this.platforms)) {
        this.enemies.splice(i, 1);
      }
    }
    
    this.barrelSpawnCounter++;
    if (this.barrelSpawnCounter > this.barrelSpawnInterval) {
      this.enemies.push(new Enemy(100, 32, 'barrel'));
      this.barrelSpawnCounter = 0;
    }
    
    if (this.frameCount % 300 === 0 && Math.random() < 0.6) {
      this.enemies.push(new Enemy(16, 210, 'fire'));
    }
    
    for (const enemy of this.enemies) {
      if (this.mario.invincible <= 0 && this.mario.intersects(enemy)) {
        this.state = GameState.DYING;
        this.mario.die();
        return;
      }
    }
    
    if (this.mario.y < 40) {
      this.state = GameState.LEVEL_COMPLETE;
      this.score += this.bonusCounter;
    }
    
    this.bonusCounter = Math.max(0, this.bonusCounter - 1);
  }
}
