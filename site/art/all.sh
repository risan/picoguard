set -e; S=$1; cd $S/art
one() { SHEET=$1 node bake.mjs $S stage.mjs $S/art/$1 && python3 pixel.py $S/art/$1 $2 $3; }
one actors 110 1024 & one stage 110 640 & one sky 28 512 & wait
ls -la *.png | grep -v big
