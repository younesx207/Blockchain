const contractABI = [
  {
    "inputs": [
      { "internalType": "string[]", "name": "_candidates", "type": "string[]" }
    ],
    "stateMutability": "nonpayable",
    "type": "constructor"
  },
  {
    "inputs": [
      { "internalType": "string", "name": "candidate", "type": "string" }
    ],
    "name": "vote",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "anonymous": false,
    "inputs": [
      { "indexed": false, "internalType": "address", "name": "voter", "type": "address" },
      { "indexed": false, "internalType": "string", "name": "candidate", "type": "string" }
    ],
    "name": "Voted",
    "type": "event"
  },
  {
    "inputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }],
    "name": "candidates",
    "outputs": [{ "internalType": "string", "name": "", "type": "string" }],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "getCandidates",
    "outputs": [{ "internalType": "string[]", "name": "", "type": "string[]" }],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [{ "internalType": "string", "name": "candidate", "type": "string" }],
    "name": "getVotes",
    "outputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }],
    "stateMutability": "view",
    "type": "function"
  }
];

const contractAddress = "0xd9145CCE52D386f254917e481eB44e9943F39138";

window.addEventListener('load', async () => {
  if (typeof window.ethereum !== 'undefined') {
    window.web3 = new Web3(window.ethereum);
    await window.ethereum.request({ method: "eth_requestAccounts" });
    main();
  } else {
    alert('Please install MetaMask to use this voting app.');
  }
});

async function main() {
  const contract = new web3.eth.Contract(contractABI, contractAddress);
  const accounts = await web3.eth.getAccounts();

  const candidates = await contract.methods.getCandidates().call();

  const candidatesDiv = document.getElementById('candidates');
  candidatesDiv.innerHTML = '';

  candidates.forEach(name => {
    const btn = document.createElement('button');
    btn.innerText = 'Vote for ' + name;
    btn.onclick = async () => {
      await contract.methods.vote(name).send({ from: accounts[0] });
      alert('Vote submitted!');
    };
    candidatesDiv.appendChild(btn);
    candidatesDiv.appendChild(document.createElement('br'));
  });
}

async function getResults() {
  const contract = new web3.eth.Contract(contractABI, contractAddress);
  const candidates = await contract.methods.getCandidates().call();

  let resultsHtml = "";
  for (let name of candidates) {
    const votes = await contract.methods.getVotes(name).call();
    resultsHtml += `${name}: ${votes} vote(s)<br>`;
  }
  document.getElementById('results').innerHTML = resultsHtml;
}
