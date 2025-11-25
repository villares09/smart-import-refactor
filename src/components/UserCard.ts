
import { formatDate } from '../utils/dateHelpers';

export const UserCard = () => {
  return <div>{formatDate(new Date())}</div>;
};