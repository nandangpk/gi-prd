User.find_or_create_by!(username: "admin") do |user|
  user.email = "admin@gi-prd.local"
  user.password = "password"
  user.password_confirmation = "password"
  user.first_name = "Admin"
  user.last_name = "PRD"
  user.admin = :admin
  user.status = :active
end
