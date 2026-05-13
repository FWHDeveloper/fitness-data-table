import { IColumnDef, IUser } from '../models/general.models';

export const COLUMN_DEFINITIONS: IColumnDef<IUser>[] = [
  { headerText: 'id ', field: 'id', sortable: true, sortDirection: 'asc' },
  { headerText: 'name', field: 'name', sortable: true, sortDirection: '' },
  {
    headerText: 'activity',
    field: 'activity',
    sortable: true,
    sortDirection: '',
  },
  { headerText: 'weight', field: 'weight', sortable: true, sortDirection: '' },
  {
    headerText: 'duration',
    field: 'duration',
    sortable: true,
    sortDirection: '',
  },
  {
    headerText: 'caloriesBurned',
    field: 'caloriesBurned',
    sortable: true,
    sortDirection: '',
  },
  { headerText: 'status', field: 'status', sortable: true, sortDirection: '' },
  { headerText: 'date', field: 'date', sortable: true, sortDirection: '' },
];
