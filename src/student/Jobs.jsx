
import { jobs } from "../../data/jobsData";

import { Table, TableHead, TableRow, TableCell, TableBody, Button } from "@mui/material";



export default function Jobs() {

  return (

    <Table>

      <TableHead>

        <TableRow>

          <TableCell>Company</TableCell>

          <TableCell>Role</TableCell>

          <TableCell>Type</TableCell>

          <TableCell>CTC</TableCell>

          <TableCell>Action</TableCell>

        </TableRow>

      </TableHead>



      <TableBody>

        {jobs.map(job => (

          <TableRow key={job.id}>

            <TableCell>{job.company}</TableCell>

            <TableCell>{job.role}</TableCell>

            <TableCell>{job.type}</TableCell>

            <TableCell>{job.ctc}</TableCell>

            <TableCell>

              <Button variant="contained">Apply</Button>

            </TableCell>

          </TableRow>

        ))}

      </TableBody>

    </Table>

  );

}