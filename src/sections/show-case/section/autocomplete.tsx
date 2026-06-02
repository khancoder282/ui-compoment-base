import React from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Checkbox from '@mui/material/Checkbox';
import TextField from '@mui/material/TextField';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import Autocomplete from '@mui/material/Autocomplete';

import { Border, BorderLabel } from 'src/components/utils';

export function AutocompleteSection() {
  const [value, setValue] = React.useState<string | null>(top100Films[0]);
  const [inputValue, setInputValue] = React.useState('');
  return (
    <>
      <Card>
        <CardHeader title="Playground" />
        <CardContent>
          <Grid
            container
            columnSpacing={3}
            rowSpacing={4}
            sx={{
              '&>*>*': {
                pt: 5,
                height: 1,
              },
            }}
          >
            <Grid size={{ xs: 12, sm: 6 }}>
              <Border>
                <BorderLabel>Combo box</BorderLabel>
                <Autocomplete
                  fullWidth
                  options={top100Films}
                  renderInput={(params) => <TextField {...params} label="Movie" />}
                />
              </Border>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <Border>
                <BorderLabel>Controlled states</BorderLabel>
                <Stack spacing={2}>
                  <Stack>
                    <Box>{`value: ${value}`}</Box>
                    <Box>{`inputValue: ${inputValue}`}</Box>
                  </Stack>
                  <Autocomplete
                    fullWidth
                    value={value}
                    onChange={(_, newValue) => {
                      setValue(newValue);
                    }}
                    inputValue={inputValue}
                    onInputChange={(_, newInputValue) => {
                      setInputValue(newInputValue);
                    }}
                    options={top100Films}
                    renderInput={(params) => <TextField {...params} label="Movie" />}
                  />
                </Stack>
              </Border>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <Border>
                <BorderLabel>Multiple values</BorderLabel>
                <Autocomplete
                  fullWidth
                  multiple
                  limitTags={3}
                  options={top100Films}
                  renderInput={(params) => <TextField {...params} label="Movie" />}
                />
              </Border>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <Border>
                <BorderLabel>Free solo</BorderLabel>
                <Autocomplete
                  fullWidth
                  freeSolo
                  options={top100Films}
                  renderInput={(params) => <TextField {...params} label="Movie" />}
                />
              </Border>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <Border>
                <BorderLabel>Checkboxes</BorderLabel>
                <Autocomplete
                  fullWidth
                  multiple
                  options={top100Films}
                  disableCloseOnSelect
                  renderOption={(props, option, { selected }) => {
                    const { key, ...optionProps } = props;
                    return (
                      <li key={key} {...optionProps}>
                        <Checkbox sx={{ p: 0, pr: 1 }} checked={selected} />
                        {option}
                      </li>
                    );
                  }}
                  renderInput={(params) => <TextField {...params} label="Movie" />}
                />
              </Border>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <Border>
                <BorderLabel>Size</BorderLabel>
                <Stack spacing={2}>
                  <Autocomplete
                    fullWidth
                    multiple
                    options={top100Films}
                    size="medium"
                    renderInput={(params) => <TextField {...params} label="Movie (medium)" />}
                  />
                  <Autocomplete
                    fullWidth
                    multiple
                    options={top100Films}
                    size="small"
                    renderInput={(params) => <TextField {...params} label="Movie (small)" />}
                  />
                </Stack>
              </Border>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      <Card>
        <CardHeader title="Playground" />
        <CardContent>
          <Border>
            <BorderLabel>Variants</BorderLabel>
            <Grid container spacing={3}>
              <Grid size={{ xs: 12, sm: 4 }}>
                <Autocomplete
                  fullWidth
                  defaultValue={top100Films[0]}
                  options={top100Films}
                  renderInput={(params) => <TextField {...params} label="Movie" />}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <Autocomplete
                  fullWidth
                  defaultValue={top100Films[0]}
                  options={top100Films}
                  renderInput={(params) => <TextField {...params} label="Movie" variant="filled" />}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <Autocomplete
                  fullWidth
                  defaultValue={top100Films[0]}
                  options={top100Films}
                  renderInput={(params) => (
                    <TextField {...params} label="Movie" variant="standard" />
                  )}
                />
              </Grid>
            </Grid>
          </Border>
        </CardContent>
      </Card>
    </>
  );
}

const top100Films = [
  'The Shawshank Redemption',
  'The Godfather',
  'The Godfather: Part II',
  'The Dark Knight',
  '12 Angry Men',
  "Schindler's List",
  'Pulp Fiction',
  'The Lord of the Rings: The Return of the King',
  'The Good, the Bad and the Ugly',
  'Fight Club',
  'The Lord of the Rings: The Fellowship of the Ring',
  'Star Wars: Episode V - The Empire Strikes Back',
  'Forrest Gump',
  'Inception',
  'The Lord of the Rings: The Two Towers',
  "One Flew Over the Cuckoo's Nest",
  'Goodfellas',
  'The Matrix',
  'Seven Samurai',
  'Star Wars: Episode IV - A New Hope',
  'City of God',
  'Se7en',
  'The Silence of the Lambs',
  "It's a Wonderful Life",
  'Life Is Beautiful',
  'The Usual Suspects',
  'Léon: The Professional',
  'Spirited Away',
  'Saving Private Ryan',
  'Once Upon a Time in the West',
  'American History X',
  'Interstellar',
  'Casablanca',
  'City Lights',
  'Psycho',
  'The Green Mile',
  'The Intouchables',
  'Modern Times',
  'Raiders of the Lost Ark',
  'Rear Window',
  'The Pianist',
  'The Departed',
  'Terminator 2: Judgment Day',
  'Back to the Future',
  'Whiplash',
  'Gladiator',
  'Memento',
  'The Prestige',
  'The Lion King',
  'Apocalypse Now',
  'Alien',
  'Sunset Boulevard',
  'Dr. Strangelove or: How I Learned to Stop Worrying and Love the Bomb',
  'The Great Dictator',
  'Cinema Paradiso',
  'The Lives of Others',
  'Grave of the Fireflies',
  'Paths of Glory',
  'Django Unchained',
  'The Shining',
  'WALL·E',
  'American Beauty',
  'The Dark Knight Rises',
  'Princess Mononoke',
  'Aliens',
  'Oldboy',
  'Once Upon a Time in America',
  'Witness for the Prosecution',
  'Das Boot',
  'Citizen Kane',
  'North by Northwest',
  'Vertigo',
  'Star Wars: Episode VI - Return of the Jedi',
  'Reservoir Dogs',
  'Braveheart',
  'M',
  'Requiem for a Dream',
  'Amélie',
  'A Clockwork Orange',
  'Like Stars on Earth',
  'Taxi Driver',
  'Lawrence of Arabia',
  'Double Indemnity',
  'Eternal Sunshine of the Spotless Mind',
  'Amadeus',
  'To Kill a Mockingbird',
  'Toy Story 3',
  'Logan',
  'Full Metal Jacket',
  'Dangal',
  'The Sting',
  '2001: A Space Odyssey',
  "Singin' in the Rain",
  'Toy Story',
  'Bicycle Thieves',
  'The Kid',
  'Inglourious Basterds',
  'Snatch',
  '3 Idiots',
  'Monty Python and the Holy Grail',
];
