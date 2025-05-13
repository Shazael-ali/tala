<h1 class='text-center'><?= $treedata['title'] ?? '' ?></h1>
<?php if (!empty($treedata['attrs']['images'][0]['url'])): ?>
<div class='image-container text-center'>
    <img src="<?= $treedata['attrs']['images'][0]['url'] ?>" alt="Tree Image">
</div>
<?php endif; ?>
<?php if (!empty($treedata['excerpt'])): ?>
<p class='messageBox' style='line-height:1.2;'><?= $treedata['excerpt']; ?></p>
<?php endif; ?>
<div>
    <div>
        <?php if (!empty($treedata['location'])): ?>
        <h3>Location:</h3><?= $treedata['location'] ?>
        <?php endif; ?>

        <?php if (!empty($data['firstName'])): ?>
        <h3>First Name:</h3>
        <p><?= $data['firstName']; ?></p>
        <?php endif; ?>

        <?php if (!empty($data['lastName'])): ?>
        <h3>Last Name:</h3>
        <p><?= $data['lastName']; ?></p>
        <?php endif; ?>

        <?php if (!empty($data['phone'])): ?>
        <h3>Phone:</h3>
        <p><?= $data['phone']; ?></p>
        <?php endif; ?>

        <?php if (!empty($data['email'])): ?>
        <h3>Email:</h3>
        <p><?= $data['email']; ?></p>
        <?php endif; ?>

        <?php if (!empty($data['message'])): ?>
        <h3>Message :</h3>
        <p class='messageBox' style='line-height:1.2;'><?= $data['message']; ?></p>
        <?php endif; ?>
    </div>

    <?php if (!empty($treedata['url'])): ?>
    <div class='text-center'>
        <a href="<?= $treedata['url'] ?>" style="display: inline-block; background-color: #356859; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; margin-top: 10px;">See More Details</a>
    </div>
    <?php endif; ?>


    <style>
        .container {
            max-width: 100%;
        }

        .text-center {
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
        }

        p {
            font-family: Poppins, sans-serif;
            color: #356859;
            margin: 8px 0;
        }

        h2,
        h3 {
            color: #1E453A;
            font-family: Poppins, sans-serif;
            margin: 16px 0;
        }

        .messageBox {
            background-color: #f5f5f5;
            padding: 16px;
            border-radius: 8px;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
            color: #356859;
        }

        .image-container {
            display: flex;
            justify-content: center;
            align-items: center;
            margin: auto;

            min-height: 200px;
        }

        img {
            width: 200px;
            height: 200px;
            object-fit: cover;
        }
    </style>
