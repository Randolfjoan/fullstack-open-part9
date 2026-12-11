import { randomUUID } from 'node:crypto';

import patientsSeed from '../data/patients.js';
import {
  type Entry,
  type NewEntry,
  type NonSensitivePatient,
  type Patient,
  type PatientFormValues,
} from '../types.js';

const patients: Patient[] = patientsSeed.map((patient) => ({
  ...patient,
  entries: patient.entries.map((entry) => ({ ...entry })),
}));

const toNonSensitive = (patient: Patient): NonSensitivePatient => ({
  id: patient.id,
  name: patient.name,
  dateOfBirth: patient.dateOfBirth,
  occupation: patient.occupation,
  gender: patient.gender,
});

export const patientService = {
  getAll: (): NonSensitivePatient[] => patients.map(toNonSensitive),

  getOne: (id: string): Patient | undefined =>
    patients.find((patient) => patient.id === id),

  create: (values: PatientFormValues): Patient => {
    const created: Patient = {
      id: randomUUID(),
      name: values.name,
      dateOfBirth: values.dateOfBirth,
      ssn: values.ssn,
      occupation: values.occupation,
      gender: values.gender,
      entries: [],
    };

    patients.push(created);

    return created;
  },

  addEntry: (patientId: string, entry: NewEntry): Entry | undefined => {
    const patient = patients.find((candidate) => candidate.id === patientId);

    if (!patient) {
      return undefined;
    }

    const created = { ...entry, id: randomUUID() } as Entry;

    patient.entries.push(created);

    return created;
  },
};

export default patientService;
