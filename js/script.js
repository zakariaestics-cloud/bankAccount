elements={
    balance: document.getElementById("balance"),
    depositeBtn: document.getElementById("depositeBtn"),
    widthrawBtn: document.getElementById("widthrawBtn"),
    // section of widthraw
    widthrawSection: document.getElementById("widthrawSection"),
    widthrawInput: document.getElementById("widthrawInput"),
    submitWidthraw: document.getElementById('submitWidthraw'),
    // section of deposite
    depositeSection: document.getElementById("depositeSection"),
    depositInput: document.getElementById("depositInput"),
    submitdeposit: document.getElementById("submitdeposit"), 
}
class BankAccount {
  constructor(){
    this.balance= 0;
    this.transactions =[];
  }
  deposit(depoAmount){
    if(depoAmount>0){
      let obj={
        type:"deposit",
        amount:depoAmount,
      }
      this.transactions.push(obj);
      this.balance+=Number(depoAmount);
    updateBalance();
    }else if(depoAmount<=0){
      return "Deposit amount must be greater than zero.";
     
    }
  }
  withdraw(amount){
    if(amount>0&&amount<=this.balance){
      let obj={
        type:"withdraw",
        amount: amount,
      }
      this.transactions.push(obj)
      this.balance-=Number(amount);
      return `Successfully withdrew $${amount}. New balance: $${this.balance}`
    }else if(amount<=0||amount>this.balance){
      return "Insufficient balance or invalid amount.";
    }
  }
  checkBalance (){
    // return `Current balance: $${this.balance}`
    return this.balance;
  }
  listAllDeposits (){
    let depo=[];
    this.transactions.forEach((trans)=>{if(trans.type=="deposit"){

      depo.push(trans.amount);
    }})
    return `Deposits: ${depo.join(",")}`;
  }
  listAllWithdrawals(){
    let width=[];
    this.transactions.forEach((trans)=>{if(trans.type=="withdraw"){
      width.push(trans.amount);
    }})

    return `Withdrawals: ${width.join(",")}`;
  }
}
const myAccount= new BankAccount;
elements.depositeBtn.addEventListener("click",()=>{
    elements.depositeSection.classList.toggle("hidden")
})
elements.widthrawBtn.addEventListener("click",()=>{
    elements.widthrawSection.classList.toggle("hidden")
})
const updateBalance=()=>{
    elements.balance.textContent= myAccount.checkBalance();
}
const depositeMoney=()=>{
    let value=depositInput.value;
    myAccount.deposit(value);
    updateBalance();
}
const widthrawMoney=()=>{
    let value=widthrawInput.value;
    myAccount.withdraw(value);
    updateBalance();
}
elements.submitWidthraw.addEventListener("click",widthrawMoney);
elements.submitdeposit.addEventListener("click",depositeMoney)
updateBalance();
