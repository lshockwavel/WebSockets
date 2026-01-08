import { SocketHandler } from '../utils/SocketHandler.js'

export class ClickHandler extends SocketHandler {
  constructor(io, socket) {
    super(io, socket)
    this
      .on('CLICK_EVENT', this.broadcastClick)
  }

  broadcastClick(clickData) {
    this.messageAll('CLICK_EVENT', clickData)
  }
}