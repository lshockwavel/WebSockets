import { SocketHandler } from '../utils/SocketHandler.js'

class ClickHandler extends SocketHandler {
  constructor() {
    super()
    this
      .on('CLICK_EVENT', this.drawClick)
  }

  drawClick(data) {
    const el = document.createElement('div')
    el.classList.add('click-dot')
    el.style.top = `${data.y}px`
    el.style.left = `${data.x}px`
    document.body.appendChild(el)
  }
}

export const clickHandler = new ClickHandler()