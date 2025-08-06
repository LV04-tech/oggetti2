// Crea un oggetto agenda con una proprietà che comprenda una lista di contatti con un nome e un numero di telefono, ed abbia diverse funzionalità tra cui:
// mostrare tutti i contatti dell’agenda
// mostrare un singolo contatto
// eliminare un contatto dall’agenda
// aggiungere un nuovo contatto
// modificare un contatto esistente  

// Suggerimento:

// let rubrica = {
//   'contacts': [
//       {'nome': 'Nicola', 'telefono': '3331111111'},
//       {'nome': 'Lorenzo', 'telefono': '3332222222'},
//       {'nome': 'Paola', 'telefono': '3333333333'},
//       {'nome': 'Jenny', 'telefono': '3334444444'}
//   ],
//   ...
// }



let rubrica = {
  'lista' : [
    {'name': 'Nicola', 'number': '333311111'},
    {'name': 'Lorenzo','number': '333222222'},
    {'name': 'Paola', 'number': '3333333333'},
    {'name': 'Jenny', 'number': '3334444444'}
  ],
  
  showAllContacts : function () {
   this.lista.forEach(contatto =>{
    console.log(`${contatto.name}: ${contatto.number}`);
    
   }) 
  },

  showContact : function(nome){
    let contatto = this.lista.find(contatto => contatto.name == nome)

    if(contatto){
      console.log(`Contatto trovato: ${contatto.name}: ${contatto.number}`);
      
   }else{
    console.log('contatto non trovato');
    }

  },

  DeleteContact : function(nome, numero) {
    let contatto = this.lista.find(contatto => contatto.name == nome)
    let index = this.lista.indexOf(contatto)
    if(contatto){
      this.lista.splice(index, 1)
      console.log(`${nome} contatto eliminato`);
      }else{
        this.lista.push('name: nome, number: numero')
        console.log('contatto non trovato');
    }
  },


  addContact : function(nome, numero){
    let contatto = this.lista.push(contatto => contatto.name == nome)
    this.lista.push('name: nome, number: numero');
    if(contatto){
      console.log(`${nome} contatto aggiunto`);
      }else{
        console.log('contatto non trovato');
      }
  }


};

rubrica.showAllContacts();
rubrica.showContact();
rubrica.DeleteContact('Paola');
rubrica.addContact('Kira')



