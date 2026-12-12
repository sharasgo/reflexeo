# Security Specification for N0IISE Agency Showcase

## Data Invariants
- `BlogPost`: Slug must be unique (enforced at app level, but rule-checked for existence check). Status must be 'draft' or 'published'.
- `Testimonial`: Content must be between 10 and 1000 characters.
- `ContactMessage`: Email must be a valid format (app side, but rule-checked for string size).

## The "Dirty Dozen" Payloads
1. Create a `BlogPost` as an unauthenticated user. (PERMISSION_DENIED)
2. Create a `BlogPost` with `status: 'published'` as an authenticated non-admin user. (PERMISSION_DENIED)
3. Update a `BlogPost` `imageUrl` as an unauthenticated user. (PERMISSION_DENIED)
4. Delete a `BlogPost` as an unauthenticated user. (PERMISSION_DENIED)
5. Create a `Testimonial` as an unauthenticated user. (PERMISSION_DENIED)
6. Read a `ContactMessage` as an unauthenticated user. (PERMISSION_DENIED)
7. List all `ContactMessage` documents as an unauthenticated user. (PERMISSION_DENIED)
8. Update a `ContactMessage` `status` as an unauthenticated user. (PERMISSION_DENIED)
9. Bulk delete `ContactMessages` as an unauthenticated user. (PERMISSION_DENIED)
10. Create a `BlogPost` with an ID that is 200KB long. (PERMISSION_DENIED)
11. Update a `BlogPost` and set `createdAt` to a future date manually. (PERMISSION_DENIED)
12. Create a `ContactMessage` with a 1MB message body. (PERMISSION_DENIED)

## Role Definition
- `Admin`: User whose UID is in the `/admins` collection. (I'll bootstrap the current user).
