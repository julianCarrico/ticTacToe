class TicTacToe {
    constructor(cellSelector, statusSelector, restartSelector) {
        this.cells = document.querySelectorAll(cellSelector)
        this.statusText = document.querySelector(statusSelector)
        this.restartBTN = document.querySelector(restartSelector)
        this.winCoditions = [
            [0, 1, 2],
            [3, 4, 5],
            [6, 7, 8],
            [0, 3, 6],
            [1, 4, 7],
            [2, 5, 8],
            [0, 4, 8],
            [2, 4, 6]
        ]
        this.options = Array(9).fill('')
        this.currentPlayer = 'X'
        this.running = false
        this.initalizeGame()
    }
    initalizeGame() {
        this.cells.forEach(cell => {
            cell.addEventListener('click', (e) => this.handleClickCell(e))
        })
        this.restartBTN.addEventListener('click', () => this.restartGame())
        this.statusText.textContent = `${this.currentPlayer}'s turn`
        this.running = true
    }
    handleClickCell(e) {
        const cell = e.target
        const index = cell.getAttribute("cellIndex")

        if (this.options[index] !== '' || !this.running) return

        this.updateCell(cell, index)
        this.checkForWinner()
    }
    updateCell(cell, index) {
        this.options[index] = this.currentPlayer
        cell.textContent = this.currentPlayer
    }
    changePlayer() {
        this.currentPlayer = (this.currentPlayer === 'X') ? 'O' : 'X'
        this.statusText.textContent = `${this.currentPlayer}'s turn`
    }
    checkForWinner() {
        for (let condition of this.winCoditions) {
            const [a, b, c] = condition
            const cellA = this.options[a]
            const cellB = this.options[b]
            const cellC = this.options[c]

            if (cellA && cellA === cellB && cellB === cellC) {
                this.endGame(`${this.currentPlayer} wins!`)
                return
            }
        }
        if (!this.options.includes('')) {
            this.endGame('Draw!')
            return
        }
        this.changePlayer()
    }
    endGame(message) {
        this.statusText.textContent = message
        this.running = false
    }
    restartGame() {
        this.options.fill('')
        this.currentPlayer = 'X'
        this.running = true

        this.cells.forEach(cell => cell.textContent = '')
        this.statusText.textContent = `${this.currentPlayer}'s turn`
    }

}
const game = new TicTacToe('.cell', '#statusText', '#restartBTN')