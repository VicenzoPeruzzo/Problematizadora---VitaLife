{
  "name": "Doctor",
  "type": "object",
  "properties": {
    "name": {
      "type": "string",
      "description": "Nome completo do médico"
    },
    "specialty": {
      "type": "string",
      "description": "Especialidade médica"
    },
    "crm": {
      "type": "string",
      "description": "Número do CRM"
    },
    "photo_url": {
      "type": "string",
      "description": "URL da foto do médico"
    }
  },
  "required": [
    "name",
    "specialty",
    "crm"
  ]
}


HEATHFACILITY

{
  "name": "HealthFacility",
  "type": "object",
  "properties": {
    "name": {
      "type": "string",
      "description": "Nome do estabelecimento"
    },
    "type": {
      "type": "string",
      "enum": [
        "hospital",
        "clinic",
        "health_center"
      ],
      "description": "Tipo de estabelecimento"
    },
    "address": {
      "type": "string",
      "description": "Endereço completo"
    },
    "latitude": {
      "type": "number",
      "description": "Latitude"
    },
    "longitude": {
      "type": "number",
      "description": "Longitude"
    },
    "phone": {
      "type": "string",
      "description": "Telefone"
    }
  },
  "required": [
    "name",
    "type",
    "address"
  ]
}


APPOITMENT 

{
  "name": "Appointment",
  "type": "object",
  "properties": {
    "doctor_id": {
      "type": "string",
      "description": "ID do médico"
    },
    "doctor_name": {
      "type": "string",
      "description": "Nome do médico"
    },
    "doctor_specialty": {
      "type": "string",
      "description": "Especialidade do médico"
    },
    "appointment_date": {
      "type": "string",
      "format": "date",
      "description": "Data da consulta"
    },
    "appointment_time": {
      "type": "string",
      "description": "Horário da consulta"
    },
    "status": {
      "type": "string",
      "enum": [
        "scheduled",
        "completed",
        "cancelled"
      ],
      "default": "scheduled",
      "description": "Status da consulta"
    },
    "patient_email": {
      "type": "string",
      "description": "Email do paciente"
    }
  },
  "required": [
    "doctor_id",
    "doctor_name",
    "appointment_date",
    "appointment_time"
  ]
}


REMINDER 

{
  "name": "Reminder",
  "type": "object",
  "properties": {
    "title": {
      "type": "string",
      "description": "Título do lembrete"
    },
    "message": {
      "type": "string",
      "description": "Mensagem do lembrete"
    },
    "type": {
      "type": "string",
      "enum": [
        "appointment",
        "subscription",
        "welcome"
      ],
      "description": "Tipo de lembrete"
    },
    "date": {
      "type": "string",
      "format": "date-time",
      "description": "Data e hora do lembrete"
    },
    "is_read": {
      "type": "boolean",
      "default": false,
      "description": "Se o lembrete foi lido"
    },
    "user_email": {
      "type": "string",
      "description": "Email do usuário"
    }
  },
  "required": [
    "title",
    "message",
    "type"
  ]
}
