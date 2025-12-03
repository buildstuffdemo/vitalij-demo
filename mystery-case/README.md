# 🕵️ Mystery Case: The Lost Crypto Key

Welcome, Digital Archaeologist.
Billionaire Satoshi Nakamoto II has lost his private key. You have been hired to find it.

## 🕵️ How to Play

### 1. Start the Game
Initialize your case file to track your progress.
```bash
genaiscript run mystery-case/00-game-engine/start-game --vars user="YourName"
```
This creates a GitHub Issue that serves as your "Case File".

### 2. Solve the Mysteries
Follow the exercises in order. Each exercise unlocks a new clue and a new rank.

| Exercise | Rank | Topic |
| :--- | :--- | :--- |
| [01-butler-interview.md](./01-butler-interview.md) | Rookie -> Detective | Script Basics & Parameters |
| [02-messy-desktop.md](./02-messy-desktop.md) | Detective -> Analyst | Context Management |
| [03-cipher-breaker.md](./03-cipher-breaker.md) | Analyst -> Cryptographer | Custom Tools |
| [04-transaction-log.md](./04-transaction-log.md) | Cryptographer -> Hunter | RAG (Vector Search) |
| [05-spending-spree.md](./05-spending-spree.md) | Hunter -> Tycoon | Production Agents |

### 3. Submit Evidence
After completing an exercise, submit your findings to upgrade your rank.
```bash
genaiscript run mystery-case/00-game-engine/submit-evidence --vars exercise="1" evidenceFile="output.md" user="YourName"
```
*Replace `1` with the exercise number and `output.md` with your result file.*
Good luck. The fortune awaits. 🔑
