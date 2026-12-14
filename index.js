const express = require('express')
const cors = require('cors')
const app = express()
app.use(express.static('dist'))
app.use(express.json())
app.use(cors())


const morgan = require('morgan')

morgan.token('body', (request) => JSON.stringify(request.body))
app.use(morgan(':method :url :status :res[content-length] - :response-time ms :body'))

let persons = [
    { 
      "id": "1",
      "name": "Arto Hellas", 
      "number": "040-123456"
    },
    { 
      "id": "2",
      "name": "Ada Lovelace", 
      "number": "39-44-5323523"
    },
    { 
      "id": "3",
      "name": "Dan Abramov", 
      "number": "12-43-234345"
    },
    { 
      "id": "4",
      "name": "Mary Poppendieck", 
      "number": "39-23-6423122"
    }
]

const generateId = () => {
    const maxId = persons.length > 0
    ? Math.max(... persons.map(p => Number(p.id))) 
    : 0
    return(String(maxId + 1))
}

app.get('/', (request,response) => {
    response.send('<h1>Hello World!</h1>')
}) 

app.get('/api/persons', (request,response) => {
    response.json(persons)
})

app.get('/api/persons/:id', (request,response) => {
    const id = request.params.id
    const person = persons.find(person => person.id === id)
    if (person) {
        response.json(person)
    }
    else {
        response.status(404).end()
    }
})

app.post('/api/persons', (request,response) => {

    const newPerson = request.body

    if (!newPerson.name || !newPerson.number) {
        response.status(400).end()
    }
    else {
            if (persons.some(p => p.name === newPerson.name)) {
                response.status(400).json({ error: 'name must be unique'})
            }
            else {
                newPerson.id = generateId()
                console.log(newPerson)

                persons = persons.concat(newPerson)
                response.json(newPerson)
            }
    }

})

app.delete('/api/persons/:id', (request,response) => {
    const id = request.params.id
    persons = persons.filter(person => person.id !== id)

    response.status(204).end()
})

app.get('/info', (request,response) => {
    const date = new Date()
    response.send(`<p>Phonebook has info for ${persons.length} people <br/><br/> ${date}</p>`)
})

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})