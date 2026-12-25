export interface GameMode {
  name: string;
  head: string;
  body: string;
  food: string;
  back: string;
  bgMusic: HTMLAudioElement | null;
  gameOver: string;
}

export const normalMode: GameMode = {
  name: "normal",
  head: 'url("/images/snakeHead.jpg")',
  body: 'url("/images/snakeHead.jpg")',
  food: 'url("/images/mouseHead.png")',
  back: 'url("/images/normalBG.avif")',
  bgMusic: null,
  gameOver: "Ek Bar Or Try Kar",
};

export const modiMode: GameMode = {
  name: "modi",
  head: 'url("/images/modiji.png")',
  body: 'url("/images/modiji.png")',
  food: 'url("/images/rupee.png")',
  back: 'url("/images/parliament.jpg")',
  bgMusic: null,
  gameOver: "Nahi milenge bro 15 lakh",
};

export const zenMode: GameMode = {
  name: "zen",
  head: 'url("/images/zenHead.png")',
  body: 'url("/images/zenHead.png")',
  food: 'url("/images/zenFood.png")',
  back: 'url("/images/zenBG.jpeg")',
  bgMusic: null,
  gameOver: "It Just A Game Brother , Try Again",
};