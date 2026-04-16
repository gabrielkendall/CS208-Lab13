(function() {
// Size of a single snowflake
const flakeSize = 8;
const flakes = [];
const snowman = [];

window.addEventListener("DOMContentLoaded", function() {
   let canvas = document.getElementById("bottomCanvas");

   initSnowflakes(canvas);
   initSnowman(canvas);
   animate(canvas);
});

//  Setup snowflakes 
function initSnowflakes(canvas) {
   for (let i = 0; i < 100; i++) {
      flakes.push({
         x: Math.random() * canvas.width,
         y: Math.random() * canvas.height,
         speed: Math.random() * 2 + 0.5
      });
   }
}

//  Setup snowman 
function initSnowman(canvas) {
      snowman.push({
         x: 50,
         y: 200,
         basey: 200,
         size: 50,
         basesize: 50,
         direction: 1
      })

      snowman.push({
         x: 50,
         y: 120,
         basey: 120,
         size: 40,
         basesize: 40,
         direction: 1
      })

      snowman.push({
         x: 50,
         y: 60,
         basey: 60,
         size: 25,
         basesize: 25,
         direction: 1
      })
}

//  Animation 
function animate(canvas) {
   // Redraw static objects
   drawGround(canvas);
   drawSnowText(canvas);

   // Draw new snowman
   updateSnowman(canvas);
   drawSnowman(canvas);

   // Draw new snowflakes
   updateSnowflakes(canvas);
   drawSnowflakes(canvas);

   requestAnimationFrame(() => animate(canvas));
}

//  Base
function drawGround(canvas) {
   let ctx = canvas.getContext("2d");

   // Background
   ctx.fillStyle = "#bbb";
   ctx.fillRect(0, 0, canvas.width, canvas.height);

   // Ground
   ctx.fillStyle = "brown";
   ctx.fillRect(0, canvas.height - 80, canvas.width, canvas.height);
}

//  Snow text 
function drawSnowText(canvas) {
   let ctx = canvas.getContext("2d");

   ctx.font = "80px Verdana";
   ctx.textAlign = "center";
   ctx.textBaseline = "top";
   ctx.fillStyle = "blue";
   ctx.fillText("SNOW", canvas.width / 2, 10);
}

//  Snowman 
function drawSnowman(canvas) {
   let ctx = canvas.getContext("2d");

   ctx.fillStyle = "white";

   for (let ball of snowman) {
      ctx.beginPath();
      ctx.arc(ball.x, ball.y, ball.size, 0, Math.PI * 2);
      ctx.fill();
   }
}

//  Update Snowflakes 
function updateSnowflakes(canvas) {
   for (let flake of flakes) {
      flake.y += flake.speed;

      // side drift
      flake.x += Math.random() * 1 - 0.5;

      // clear off screen
      if (flake.y > canvas.height) {
         flake.y = 0;
         flake.x = Math.random() * canvas.width;
      }
   }
}

// Update Snowman 
function updateSnowman(canvas) {

   for (let ball of snowman) {
      
      // normalized quadratic speed toward middle of canvas
      let centerX = canvas.width / 2;
      let distance = Math.abs(ball.x - centerX);
      let normalized = distance / centerX;
      let multiplier = 1.4 - 0.75 * normalized;


      // side drift - faster in the middle
      ball.x += ball.direction * multiplier;


      // Look like snowman is moving closer in the middle
      ball.size = ball.basesize * multiplier;

      let offset = 60 * (multiplier - 1);
      if (ball.basey > 120) {
         ball.y = ball.basey + offset; // move down
      } else if (ball.basey < 120) {
         ball.y = ball.basey - offset; // move up
      } else {
         ball.y = ball.basey; // center ball stays fixed
      }

      // clear off screen
      if (ball.x > (canvas.width - 50)) {
         ball.direction = -1;
      } else if (ball.x < (50)) {
         ball.direction = 1;
      }

   }
}

// Draw all snowflakes
function drawSnowflakes(canvas) {
   for (let flake of flakes) {
      drawSingleFlake(canvas, flake.x, flake.y);
   }
}

// Single flake
function drawSingleFlake(canvas, x, y) {
   let ctx = canvas.getContext("2d");

   ctx.beginPath();
   ctx.moveTo(x, y);
   ctx.lineTo(x + flakeSize / 2, y + flakeSize / 2);
   ctx.lineTo(x, y + flakeSize);
   ctx.lineTo(x - flakeSize / 2, y + flakeSize / 2);
   ctx.closePath();

   ctx.fillStyle = "#eee";
   ctx.fill();
}
})();