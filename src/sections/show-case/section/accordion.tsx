import { useId } from 'react';

import Card from '@mui/material/Card';
import Button from '@mui/material/Button';
import Accordion from '@mui/material/Accordion';
import CardHeader from '@mui/material/CardHeader';
import Typography from '@mui/material/Typography';
import CardContent from '@mui/material/CardContent';
import AccordionActions from '@mui/material/AccordionActions';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';

import { Iconify } from 'src/components/iconify';
import { Border, BorderLabel } from 'src/components/utils';
import { AccordionWrapper, AccordionStandalone } from 'src/components/accordion';

export function AccordionSection() {
  const id = useId();
  return (
    <>
      <Card>
        <CardHeader title="Simple" />
        <CardContent>
          <Border>
            <Accordion>
              <AccordionSummary aria-controls={`${id}-panel1-content`} id={`${id}-panel1-header`}>
                <Typography component="span">Accordion 1</Typography>
              </AccordionSummary>
              <AccordionDetails>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada lacus
                ex, sit amet blandit leo lobortis eget.
              </AccordionDetails>
            </Accordion>
            <Accordion>
              <AccordionSummary aria-controls={`${id}-panel2-content`} id={`${id}-panel2-header`}>
                <Typography component="span">Accordion 2</Typography>
              </AccordionSummary>
              <AccordionDetails>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada lacus
                ex, sit amet blandit leo lobortis eget.
              </AccordionDetails>
            </Accordion>
            <Accordion defaultExpanded>
              <AccordionSummary aria-controls={`${id}-panel3-content`} id={`${id}-panel3-header`}>
                <Typography component="span">Accordion Actions</Typography>
              </AccordionSummary>
              <AccordionDetails>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada lacus
                ex, sit amet blandit leo lobortis eget.
              </AccordionDetails>
              <AccordionActions>
                <Button>Cancel</Button>
                <Button>Agree</Button>
              </AccordionActions>
            </Accordion>
          </Border>
        </CardContent>
      </Card>
      <Card>
        <CardHeader title="Custom styles" />
        <CardContent>
          <Border>
            <BorderLabel>Wrapper</BorderLabel>
            <AccordionWrapper mt={1}>
              <Accordion>
                <AccordionSummary
                  aria-controls={`${id}-panel1-content-2`}
                  id={`${id}-panel1-header-2`}
                >
                  <Typography component="span">Accordion 1</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada
                  lacus ex, sit amet blandit leo lobortis eget.
                </AccordionDetails>
              </Accordion>
              <Accordion>
                <AccordionSummary
                  aria-controls={`${id}-panel2-content-2`}
                  id={`${id}-panel2-header-2`}
                >
                  <Typography component="span">Accordion 2</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada
                  lacus ex, sit amet blandit leo lobortis eget.
                </AccordionDetails>
              </Accordion>
              <Accordion defaultExpanded>
                <AccordionSummary
                  aria-controls={`${id}-panel3-content-2`}
                  id={`${id}-panel3-header-2`}
                >
                  <Typography component="span">Accordion Actions</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada
                  lacus ex, sit amet blandit leo lobortis eget.
                </AccordionDetails>
                <AccordionActions>
                  <Button>Cancel</Button>
                  <Button>Agree</Button>
                </AccordionActions>
              </Accordion>
            </AccordionWrapper>
          </Border>
          <Border mt={4}>
            <BorderLabel>Standalone</BorderLabel>
            <AccordionStandalone mt={1}>
              <Accordion>
                <AccordionSummary
                  expandIcon={<Iconify icon="eva:arrow-ios-downward-fill" />}
                  aria-controls={`${id}-panel1-content-3`}
                  id={`${id}-panel1-header`}
                >
                  <Typography component="span">Accordion 1</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada
                  lacus ex, sit amet blandit leo lobortis eget.
                </AccordionDetails>
              </Accordion>
              <Accordion>
                <AccordionSummary
                  expandIcon={<Iconify icon="eva:arrow-ios-downward-fill" />}
                  aria-controls={`${id}-panel2-content-3`}
                  id={`${id}-panel2-header`}
                >
                  <Typography component="span">Accordion 2</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada
                  lacus ex, sit amet blandit leo lobortis eget.
                </AccordionDetails>
              </Accordion>
              <Accordion defaultExpanded>
                <AccordionSummary
                  expandIcon={<Iconify icon="eva:arrow-ios-downward-fill" />}
                  aria-controls={`${id}-panel3-content-3`}
                  id={`${id}-panel3-header`}
                >
                  <Typography component="span">Accordion Actions</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada
                  lacus ex, sit amet blandit leo lobortis eget.
                </AccordionDetails>
                <AccordionActions>
                  <Button>Cancel</Button>
                  <Button>Agree</Button>
                </AccordionActions>
              </Accordion>
            </AccordionStandalone>
          </Border>
        </CardContent>
      </Card>
    </>
  );
}
