import { supabase } from '../lib/supabase'

export const createManagerUser = async () => {
  try {
    console.log('Creating manager user...')
    
    const { data, error } = await supabase.auth.signUp({
      email: 'shajusrt10@gmail.com',
      password: 'Shaju@123',
      options: {
        data: {
          name: 'Shaju Manager',
          role: 'manager',
        },
      },
    })

    if (error) {
      console.error('Error creating manager user:', error.message)
      return { success: false, error: error.message }
    }

    if (data.user) {
      console.log('Manager user created successfully!')
      console.log('User ID:', data.user.id)
      console.log('Email:', data.user.email)
      return { success: true, user: data.user }
    }

    return { success: false, error: 'Unknown error occurred' }
  } catch (err) {
    console.error('Failed to create manager user:', err)
    return { success: false, error: 'Network or connection error' }
  }
}