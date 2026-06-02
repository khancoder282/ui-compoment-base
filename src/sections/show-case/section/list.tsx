import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';

import { Border, Center } from 'src/components/utils';

import BasicList from './list/basic-list';
import NestedList from './list/nested-list';
import FolderList from './list/folder-list';

export function ListSection() {
  return (
    <>
      <Card>
        <CardHeader title="Simple" />
        <CardContent>
          <Border>
            <Center>
              <BasicList />
            </Center>
          </Border>
        </CardContent>
      </Card>
      <Card>
        <CardHeader title="Nested list" />
        <CardContent>
          <Border>
            <Center>
              <NestedList />
            </Center>
          </Border>
        </CardContent>
      </Card>
      <Card>
        <CardHeader title="Folder list" />
        <CardContent>
          <Border>
            <Center>
              <FolderList />
            </Center>
          </Border>
        </CardContent>
      </Card>
    </>
  );
}
