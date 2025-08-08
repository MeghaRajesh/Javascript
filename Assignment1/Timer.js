function Timer() {
  this.seconds = 0;
  setInterval(x=>{
    this.seconds++;
    console.log("Action:", this.seconds);
  }, 1000);
}
const t = new Timer();