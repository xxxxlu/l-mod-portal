// /admin and everything below it: not part of this site (see functions/_not_found.js).
import { notFound } from '../_not_found.js';

export const onRequest = () => notFound();
