# This file should ensure the existence of records required to run the application in every environment (production,
# development, test). The code here should be idempotent so that it can be executed at any point in every environment.
# The data can then be loaded with the bin/rails db:seed command (or created alongside the database with db:setup).
#
# Example:
#
#   ["Action", "Comedy", "Drama", "Horror"].each do |genre_name|
#     MovieGenre.find_or_create_by!(name: genre_name)
#   end
puts "deleting old data..."

User.delete_all
Game.delete_all

puts "seeding Users..."
User.create(username: "Bob", password: "testtest")

puts "seeding Games..."
Game.create(name: "Survival Shooter", directory_name: "survival_shooter")

puts "done seeding"