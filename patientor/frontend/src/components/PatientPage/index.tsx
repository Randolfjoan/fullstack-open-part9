import { useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  Box,
  Button,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from '@mui/material';

import {
  Diagnosis,
  Entry,
  HealthCheckEntry,
  HospitalEntry,
  OccupationalHealthcareEntry,
  Patient,
} from '../../types';

import diagnosisService from '../../services/diagnoses';
import patientService from '../../services/patients';

const assertNever = (value: never): never => {
  throw new Error(`Unhandled entry type: ${JSON.stringify(value)}`);
};

const EntryDetails = ({ entry }: { entry: Entry }) => {
  switch (entry.type) {
    case 'Hospital': {
      const hospital: HospitalEntry = entry;
      return (
        <Box>
          <Typography variant="body2">
            {`Discharged on ${hospital.discharge.date}: ${hospital.discharge.criteria}`}
          </Typography>
        </Box>
      );
    }
    case 'OccupationalHealthcare': {
      const occupational: OccupationalHealthcareEntry = entry;
      return (
        <Box>
          <Typography variant="body2">{`Employer: ${occupational.employerName}`}</Typography>
          {occupational.sickLeave ? (
            <Typography variant="body2">
              {`Sick leave: ${occupational.sickLeave.startDate} - ${occupational.sickLeave.endDate}`}
            </Typography>
          ) : null}
        </Box>
      );
    }
    case 'HealthCheck': {
      const healthCheck: HealthCheckEntry = entry;
      return (
        <Box>
          <Typography variant="body2">{`Health check rating: ${healthCheck.healthCheckRating ?? 0}`}</Typography>
        </Box>
      );
    }
    default:
      return assertNever(entry);
  }
};

const PatientPage = () => {
  const { id } = useParams<{ id: string }>();

  const [patient, setPatient] = useState<Patient | null>(null);
  const [diagnoses, setDiagnoses] = useState<Diagnosis[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [entryDate, setEntryDate] = useState('');
  const [entryDescription, setEntryDescription] = useState('');
  const [entrySpecialist, setEntrySpecialist] = useState('');
  const [error, setError] = useState<string | undefined>(undefined);
  const submitting = useRef(false);

  useEffect(() => {
    if (!id) {
      return;
    }

    const fetchPatient = async (): Promise<void> => {
      const fetched = await patientService.getOne(id);
      setPatient(fetched);
    };

    const fetchDiagnoses = async (): Promise<void> => {
      const fetched = await diagnosisService.getAll();
      setDiagnoses(fetched);
    };

    void fetchPatient();
    void fetchDiagnoses();
  }, [id]);

  const diagnosisName = (code: string): string => {
    const match = diagnoses.find((diagnosis) => diagnosis.code === code);

    return match ? `${code}: ${match.name}` : code;
  };

  const submitEntry = async (): Promise<void> => {
    if (!patient || submitting.current) {
      return;
    }

    submitting.current = true;

    try {
      await patientService.addEntry(patient.id, {
        type: 'HealthCheck',
        date: entryDate,
        description: entryDescription,
        specialist: entrySpecialist,
      });

      const refreshed = await patientService.getOne(patient.id);
      setPatient(refreshed);
      setEntryDate('');
      setEntryDescription('');
      setEntrySpecialist('');
      setShowAddForm(false);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Unknown error');
    } finally {
      submitting.current = false;
    }
  };

  if (!patient) {
    return (
      <Box>
        <Typography variant="h4">Loading patient...</Typography>
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h4">{patient.name}</Typography>
      <Typography variant="body1">{patient.occupation}</Typography>
      <Typography variant="body1">{patient.ssn}</Typography>
      <Typography variant="body1">{patient.dateOfBirth}</Typography>
      <Divider sx={{ marginY: 2 }} />

      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Date</TableCell>
            <TableCell>Description</TableCell>
            <TableCell>Specialist</TableCell>
            <TableCell>Diagnoses</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {patient.entries.map((entry) => (
            <TableRow key={entry.id}>
              <TableCell>{entry.date}</TableCell>
              <TableCell>{entry.description}</TableCell>
              <TableCell>{entry.specialist}</TableCell>
              <TableCell>
                {entry.diagnosisCodes
                  ? entry.diagnosisCodes.map((code) => diagnosisName(code)).join(', ')
                  : ''}
                <EntryDetails entry={entry} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {showAddForm ? (
        <Box sx={{ marginTop: 2 }}>
          <TextField
            label="Date"
            type="date"
            value={entryDate}
            onChange={({ target }) => setEntryDate(target.value)}
          />
          <TextField
            label="Description"
            value={entryDescription}
            onChange={({ target }) => setEntryDescription(target.value)}
          />
          <TextField
            label="Specialist"
            value={entrySpecialist}
            onChange={({ target }) => setEntrySpecialist(target.value)}
          />
          {error ? <Typography variant="body2">{error}</Typography> : null}
          <Button type="button" variant="contained" onClick={() => void submitEntry()}>
            Add
          </Button>
        </Box>
      ) : (
        <Button variant="contained" onClick={() => setShowAddForm(true)}>
          Add New Entry
        </Button>
      )}
    </Box>
  );
};

export default PatientPage;
