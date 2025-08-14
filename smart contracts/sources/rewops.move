module rewops::user_registry {
    use std::string::String;
    use std::signer;
    use aptos_framework::timestamp;

    const E_PROFILE_EXISTS: u64 = 1;
    const E_PROFILE_NOT_FOUND: u64 = 2;

    struct Profile has key, drop {
        owner: address,
        name: String,
        github: String,
        email: String,
        website: String,
        bio: String,
        created_at: u64,
        updated_at: u64,
    }

    public entry fun register(
        user: &signer,
        name: String,
        github: String,
        email: String,
        website: String,
        bio: String
    ) {
        let addr = signer::address_of(user);
        assert!(!exists<Profile>(addr), E_PROFILE_EXISTS);

        let now = timestamp::now_seconds();
        move_to(
            user,
            Profile {
                owner: addr,
                name,
                github,
                email,
                website,
                bio,
                created_at: now,
                updated_at: now,
            }
        );
    }
    public entry fun update(
        user: &signer,
        name: String,
        github: String,
        email: String,
        website: String,
        bio: String
    ) acquires Profile {
        let addr = signer::address_of(user);
        assert!(exists<Profile>(addr), E_PROFILE_NOT_FOUND);

        let p = borrow_global_mut<Profile>(addr);
        p.name = name;
        p.github = github;
        p.email = email;
        p.website = website;
        p.bio = bio;
        p.updated_at = timestamp::now_seconds();
    }
    public entry fun delete(user: &signer) acquires Profile {
        let addr = signer::address_of(user);
        assert!(exists<Profile>(addr), E_PROFILE_NOT_FOUND);
        let _old = move_from<Profile>(addr);
    }
    #[view]
    public fun get_profile(addr: address): (String, String, String, String, String, u64, u64) acquires Profile {
        assert!(exists<Profile>(addr), E_PROFILE_NOT_FOUND);
        let p = borrow_global<Profile>(addr);
        (
            p.name,
            p.github,
            p.email,
            p.website,
            p.bio,
            p.created_at,
            p.updated_at
        )
    }
    #[view]
    public fun has_profile(addr: address): bool {
        exists<Profile>(addr)
    }
}
