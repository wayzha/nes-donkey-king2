const NES_PALETTE = {
  BLACK:        '#000000',
  DARK_GRAY:    '#404040',
  GRAY:         '#808080',
  LIGHT_GRAY:   '#C0C0C0',
  WHITE:        '#FFFFFF',
  RED:          '#E00000',
  DARK_RED:     '#800000',
  ORANGE:       '#FF8000',
  YELLOW:       '#FFFF00',
  LIGHT_GREEN:  '#00FF00',
  GREEN:        '#008000',
  CYAN:         '#00FFFF',
  BLUE:         '#0000FF',
  DARK_BLUE:    '#000080',
  MAGENTA:      '#FF00FF',
  PINK:         '#FF80FF'
};

const SpriteData = {
  mario_stand: [
    [0,0,0,1,1,1,1,0,0,0,0,0],
    [0,0,1,1,1,1,1,1,1,1,1,0],
    [0,0,2,2,2,1,1,2,1,0,0,0],
    [0,2,1,2,1,1,1,2,1,1,1,0],
    [0,2,1,2,2,1,1,1,2,1,1,2],
    [0,2,2,1,1,1,1,2,2,2,2,0],
    [0,0,0,1,1,1,1,1,1,1,0,0],
    [0,0,3,3,3,3,3,3,0,0,0,0],
    [0,3,3,3,3,3,3,3,3,3,0,0],
    [3,3,3,3,3,3,3,3,3,3,3,0],
    [1,1,3,3,1,3,3,1,3,3,1,1],
    [1,1,1,3,3,3,3,3,3,1,1,1],
    [1,1,3,3,3,3,3,3,3,3,1,1],
    [0,0,3,3,3,0,0,3,3,3,0,0],
    [0,2,2,2,0,0,0,0,2,2,2,0],
    [2,2,2,2,0,0,0,0,2,2,2,2]
  ],
  
  mario_walk1: [
    [0,0,0,1,1,1,1,0,0,0,0,0],
    [0,0,1,1,1,1,1,1,1,1,1,0],
    [0,0,2,2,2,1,1,2,1,0,0,0],
    [0,2,1,2,1,1,1,2,1,1,1,0],
    [0,2,1,2,2,1,1,1,2,1,1,2],
    [0,2,2,1,1,1,1,2,2,2,2,0],
    [0,0,0,1,1,1,1,1,1,1,0,0],
    [0,0,3,3,3,3,3,0,0,0,0,0],
    [0,3,3,3,3,3,3,3,3,0,0,0],
    [3,3,3,3,3,3,3,3,3,0,0,0],
    [1,1,3,3,3,3,0,0,0,0,0,0],
    [0,1,1,3,3,3,3,0,0,0,0,0],
    [0,0,3,3,3,3,3,3,0,0,0,0],
    [0,0,3,3,0,0,2,2,2,0,0,0],
    [0,0,0,0,0,2,2,2,2,2,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0]
  ],
  
  mario_walk2: [
    [0,0,0,1,1,1,1,0,0,0,0,0],
    [0,0,1,1,1,1,1,1,1,1,1,0],
    [0,0,2,2,2,1,1,2,1,0,0,0],
    [0,2,1,2,1,1,1,2,1,1,1,0],
    [0,2,1,2,2,1,1,1,2,1,1,2],
    [0,2,2,1,1,1,1,2,2,2,2,0],
    [0,0,0,1,1,1,1,1,1,1,0,0],
    [0,0,0,3,3,3,3,3,3,0,0,0],
    [0,0,3,3,3,3,3,3,3,3,0,0],
    [0,0,0,3,3,3,3,0,0,0,0,0],
    [0,0,3,3,3,3,3,3,0,0,0,0],
    [0,3,3,3,0,0,3,3,3,0,0,0],
    [0,2,2,0,0,0,0,2,2,0,0,0],
    [2,2,2,2,0,0,2,2,2,2,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0]
  ],
  
  barrel: [
    [0,0,1,1,1,1,0,0],
    [0,1,2,2,2,2,1,0],
    [1,2,2,2,2,2,2,1],
    [1,2,2,2,2,2,2,1],
    [1,2,2,2,2,2,2,1],
    [1,2,2,2,2,2,2,1],
    [0,1,2,2,2,2,1,0],
    [0,0,1,1,1,1,0,0]
  ],
  
  fire: [
    [0,0,1,1,0,0],
    [0,1,2,2,1,0],
    [1,2,2,2,2,1],
    [1,2,1,1,2,1],
    [1,2,2,2,2,1],
    [0,1,2,2,1,0],
    [0,0,1,1,0,0],
    [0,0,0,0,0,0]
  ],
  
  dk: [
    [0,0,0,1,1,1,0,0],
    [0,0,1,1,1,1,1,0],
    [0,1,2,2,2,2,2,1],
    [1,2,2,2,2,2,2,2],
    [1,2,2,1,1,2,2,2],
    [1,2,2,2,2,2,2,2],
    [0,1,2,2,2,2,2,1],
    [0,0,1,1,1,1,1,0]
  ],
  
  pauline: [
    [0,0,1,1,1,0,0],
    [0,1,2,2,2,1,0],
    [1,2,2,2,2,2,1],
    [1,2,1,2,1,2,1],
    [1,2,2,2,2,2,1],
    [0,1,3,3,3,1,0],
    [0,0,1,1,1,0,0],
    [0,0,0,0,0,0,0]
  ]
};

const ColorMap = {
  0: 'transparent',
  1: NES_PALETTE.GRAY,
  2: NES_PALETTE.ORANGE,
  3: NES_PALETTE.MAGENTA
};

class SpriteRenderer {
  static drawSprite(ctx, x, y, spriteData, palette, scale = 1, flipH = false) {
    for (let row = 0; row < spriteData.length; row++) {
      for (let col = 0; col < spriteData[row].length; col++) {
        const colorIdx = spriteData[row][col];
        if (colorIdx === 0) continue;
        
        const color = palette[colorIdx];
        if (!color) continue;
        
        ctx.fillStyle = color;
        const px = flipH ? x + (spriteData[row].length - 1 - col) * scale : x + col * scale;
        ctx.fillRect(px, y + row * scale, scale, scale);
      }
    }
  }
  
  static drawMario(ctx, mario, spriteFrame) {
    const frames = [
      SpriteData.mario_stand,
      SpriteData.mario_walk1,
      SpriteData.mario_walk2,
      SpriteData.mario_walk1
    ];
    
    const sprite = frames[spriteFrame % 4];
    this.drawSprite(ctx, mario.x, mario.y, sprite, ColorMap, 1, mario.facing < 0);
  }
  
  static drawEnemy(ctx, enemy) {
    if (enemy.type === 'barrel') {
      this.drawSprite(ctx, enemy.x, enemy.y, SpriteData.barrel, ColorMap, 1);
    } else if (enemy.type === 'fire') {
      this.drawSprite(ctx, enemy.x, enemy.y, SpriteData.fire, ColorMap, 1);
    }
  }
  
  static drawDK(ctx) {
    this.drawSprite(ctx, 100, 20, SpriteData.dk, ColorMap, 1);
  }
  
  static drawPauline(ctx) {
    this.drawSprite(ctx, 150, 20, SpriteData.pauline, ColorMap, 1);
  }
  
  static drawPlatforms(ctx, platforms) {
    ctx.fillStyle = NES_PALETTE.RED;
    for (const p of platforms) {
      ctx.fillRect(p.x1, p.y, p.x2 - p.x1, 4);
    }
  }
  
  static drawLadders(ctx, ladders) {
    ctx.strokeStyle = NES_PALETTE.CYAN;
    ctx.lineWidth = 1;
    for (const l of ladders) {
      const opacity = l.broken ? 0.3 : 1;
      ctx.globalAlpha = opacity;
      ctx.beginPath();
      ctx.moveTo(l.x, l.y1);
      ctx.lineTo(l.x, l.y2);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
  }
}
