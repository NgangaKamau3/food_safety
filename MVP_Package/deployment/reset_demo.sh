#!/bin/bash
# Reset demo data for grids.co.ke MVP
# Usage: bash reset_demo.sh

set -e
cd ../backend
python manage.py flush --noinput
python manage.py loaddata ../data/restaurants.json
python manage.py loaddata ../data/ngos.json
python manage.py loaddata ../data/transactions.json
