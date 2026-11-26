import data from '../data/team.json';
import { Team, check } from './schema';

// Same gate as club.ts: an unsafe link or a missing photo path fails the build.
check(Team, data, 'src/data/team.json');
export default data;
